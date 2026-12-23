import { getChart, hasChartData, showNoData } from "../ChartUtils.js";

function plotPCDNOP(main_pie, data_nop) {
    try {
        if (!main_pie) return;

        const chart = getChart(main_pie);
        if (!hasChartData([data_nop?.Male, data_nop?.Female])) {
            showNoData(chart);
            return;
        }

        const option = {
            title: {
                text: `Total: ${Number(data_nop.Total) || 0}`,
                left: "center",
                top: "center",
                textStyle: {
                    fontSize: 14,
                },
            },
            tooltip: {
                trigger: "item",
                formatter: "{b}: {c} ({d}%)",
            },
            legend: {
                orient: "vertical",
                left: "left",
                top: "bottom",
                padding: [8, 8, 8, 8],
                itemWidth: 12,
                itemHeight: 12,
                textStyle: {
                    fontSize: 11,
                },
                data: ["Male", "Female"],
            },
            series: [
                {
                    name: "Patients",
                    type: "pie",
                    radius: ["58%", "82%"],
                    center: ["52%", "48%"],
                    avoidLabelOverlap: false,
                    label: {
                        show: false,
                        position: "center",
                    },
                    labelLine: {
                        show: false,
                    },
                    data: [
                        {
                            value: Number(data_nop.Male) || 0,
                            name: "Male",
                            itemStyle: { color: "#03A3FF" },
                        },
                        {
                            value: Number(data_nop.Female) || 0,
                            name: "Female",
                            itemStyle: { color: "#EC49A7" },
                        },
                    ],
                },
            ],
        };

        chart.setOption(option, true);
    } catch (error) {
        console.error("Error in plotPCDNOP:", error);
    }
}

function plotPCDADMF(main_bar, data_adm, data_adf) {
    try {
        if (!main_bar) return;

        const ageBands = ["Less than 28 weeks", "28 to 31 weeks", "32 to 33 weeks", "34 to 36 weeks", "37 to 38 weeks", "39 to 40 weeks", "41 weeks and above"]; // fixed order

        const maleValues = ageBands.map((band) => Number(data_adm?.[band]) || 0);
        const femaleValues = ageBands.map((band) => Number(data_adf?.[band]) || 0);
        const chart = getChart(main_bar);
        if (!hasChartData([maleValues, femaleValues])) {
            showNoData(chart);
            return;
        }

        const option = {
            tooltip: {
                trigger: "axis",
                axisPointer: {
                    type: "shadow",
                },
            },
            legend: {
                top: 10,
                data: ["Male", "Female"],
            },
            grid: {
                top: "18%",
                left: "2%",
                right: "2%",
                bottom: "20%",
                containLabel: true,
            },
            xAxis: {
                type: "category",
                data: ageBands,
                name: "Age Group (Weeks)",
                nameLocation: "middle",
                nameGap: 32,
                axisTick: { alignWithLabel: true },
                axisLabel: {
                    interval: 0,
                    fontSize: 10,
                },
            },
            yAxis: {
                type: "value",
                name: "Patient Count",
                min: 0,
                minInterval: 1,
                axisLabel: {
                    formatter: (value) => (Number.isInteger(value) ? String(value) : ""),
                },
            },
            series: [
                {
                    name: "Male",
                    type: "bar",
                    data: maleValues,
                    itemStyle: {
                        color: "#03A3FF",
                    },
                    barGap: 0,
                },
                {
                    name: "Female",
                    type: "bar",
                    data: femaleValues,
                    itemStyle: {
                        color: "#EC49A7",
                    },
                },
            ],
        };

        chart.setOption(option, true);
    } catch (error) {
        console.error("Error in plotPCDADMF:", error);
    }
}
export { plotPCDNOP, plotPCDADMF };
