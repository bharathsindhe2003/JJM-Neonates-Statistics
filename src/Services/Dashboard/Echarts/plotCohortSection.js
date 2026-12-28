import { getChart, hasChartData, showNoData } from "./ChartUtils.js";
function plotCohortSize(main_pie, mCount, fCount) {
    try {
        if (!main_pie) return;

        const chart = getChart(main_pie);
        if (mCount == 0 && fCount == 0) {
            showNoData(chart);
            return;
        }
        const totCount = mCount + fCount;
        const option = {
            title: {
                text: `Total: ${Number(totCount) || 0}`,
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
                            value: Number(mCount) || 0,
                            name: "Male",
                            itemStyle: { color: "#03A3FF" },
                        },
                        {
                            value: Number(fCount) || 0,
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

function plotCohortAgeDistribution(main_bar, age_dist) {
    try {
        if (!main_bar) return;

        const ageBands = Object.keys(age_dist);

        const maleValues = ageBands.map((band) => Number(age_dist[band]?.m) || 0);
        const femaleValues = ageBands.map((band) => Number(age_dist[band]?.f) || 0);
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
                outerBoundsMode: "same",
                outerBoundsContain: "axisLabel",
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
export { plotCohortSize, plotCohortAgeDistribution };
