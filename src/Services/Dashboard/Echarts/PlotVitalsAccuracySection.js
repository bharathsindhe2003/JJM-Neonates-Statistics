import { getChart, getChartInstance, hasChartData, showNoData } from "./ChartUtils.js";

const weekChartInteractions = new WeakMap();
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const formatDate = (timestamp) => {
    const date = new Date(Number(timestamp) * 1000);
    return `${String(date.getDate()).padStart(2, "0")}/${MONTHS[date.getMonth()]}`;
};

function formatTimestampRange(timestampRange) {
    if (typeof timestampRange !== "string") return "";

    const [start, end] = timestampRange.split(" - ").map((timestamp) => timestamp.trim());
    if (start && end) return `${formatDate(start)} - ${formatDate(end)}`;
    if (start) return formatDate(start);
    return "";
}

function formatTimestamp(timestampRange) {
    if (typeof timestampRange !== "string") return "";

    const [start, _] = timestampRange.split(" - ").map((timestamp) => timestamp.trim());
    // if (start && end) return `${formatDate(start)} - ${formatDate(end)}`;
    if (start) return formatDate(start);
    return "";
}

function plotVDPVC(main_bar, data, day_bar, onDayChartVisibilityChange) {
    try {
        if (!main_bar) return;

        const chart = getChart(main_bar);
        const dayChart = day_bar ? getChartInstance(day_bar) : null;
        onDayChartVisibilityChange?.(false);
        dayChart?.clear();
        chart.off("click");

        const week_dist = data?.week_dist;
        if (!week_dist || typeof week_dist !== "object") {
            showNoData(chart);
            return;
        }

        const weekKeys = Object.keys(week_dist).sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)));
        const values = weekKeys.map((weekKey) => Number(week_dist[weekKey]?.cnt) || 0);
        if (!hasChartData(values)) {
            showNoData(chart);
            return;
        }

        const weekLabels = weekKeys.map((weekKey, index) => `Week ${index + 1}`);
        const selectedIndex = weekKeys.length - 1;
        const getWeekBarData = (selectedWeekIndex) =>
            values.map((value, index) => ({
                value,
                itemStyle: { color: index === selectedWeekIndex ? "#e65100" : "#1e88e5" },
            }));
        const option = {
            tooltip: {
                trigger: "axis",
                axisPointer: {
                    type: "shadow",
                },
                formatter: (params) => {
                    const item = Array.isArray(params) ? params[0] : params;
                    const week = week_dist[weekKeys[item.dataIndex]];
                    const dateRange = formatTimestampRange(week?.ts);
                    return `${item.axisValue}${dateRange ? `<br/>${dateRange}` : ""}<br/>${item.marker}${item.seriesName}: ${item.value}`;
                },
            },
            grid: {
                top: "5%",
                left: "5%",
                right: "5%",
                bottom: "5%",
                outerBoundsMode: "same",
                outerBoundsContain: "axisLabel",
            },
            xAxis: {
                type: "category",
                name: "Weeks",
                nameLocation: "middle",
                nameGap: 24,
                nameTextStyle: { fontSize: 10 },
                data: weekLabels,
                axisTick: { alignWithLabel: true },
                axisLabel: {
                    fontSize: 8,
                    hideOverlap: true,
                },
            },
            yAxis: {
                type: "value",
                name: "Data Points",
                nameLocation: "middle",
                nameGap: 40,
                nameTextStyle: { fontSize: 10 },
                min: 0,
                axisLabel: {
                    fontSize: 8,
                },
            },
            series: [
                {
                    name: "Data Points",
                    type: "bar",
                    data: getWeekBarData(selectedIndex),
                    cursor: "pointer",
                },
            ],
        };

        chart.setOption(option, true);
        const selectedWeek = week_dist[weekKeys[selectedIndex]];
        const renderDailyChart = (week) => {
            if (!day_bar) return;
            requestAnimationFrame(() => {
                if (!day_bar.isConnected || !day_bar.clientWidth || !day_bar.clientHeight) return;
                const visibleDayChart = getChart(day_bar);
                plotVDPVCWeekDays(visibleDayChart, week);
                visibleDayChart.resize();
            });
        };
        if (day_bar && selectedWeek) {
            const weekLabel = `Week ${selectedIndex + 1}`;
            onDayChartVisibilityChange?.(true, weekLabel);
            renderDailyChart(selectedWeek);
        }

        const selectWeek = (selectedWeekIndex) => {
            if (!day_bar || !Number.isInteger(selectedWeekIndex) || selectedWeekIndex < 0 || selectedWeekIndex >= weekKeys.length) return;
            const weekKey = weekKeys[selectedWeekIndex];
            const selectedWeek = week_dist[weekKey];
            if (!selectedWeek) return;

            chart.setOption({ series: [{ data: getWeekBarData(selectedWeekIndex) }] });
            const weekLabel = `Week ${selectedWeekIndex + 1}`;
            onDayChartVisibilityChange?.(true, weekLabel);
            renderDailyChart(selectedWeek);
        };
        let interaction = weekChartInteractions.get(chart);
        if (!interaction) {
            interaction = { selectWeek };
            const element = chart.getDom();
            const getPoint = (event) => {
                const bounds = element.getBoundingClientRect();
                return [event.clientX - bounds.left, event.clientY - bounds.top];
            };
            element.addEventListener("click", (event) => {
                const point = getPoint(event);
                if (!point.every(Number.isFinite) || !chart.containPixel({ gridIndex: 0 }, point)) return;
                const category = chart.convertFromPixel({ xAxisIndex: 0 }, point[0]);
                interaction.selectWeek(Math.round(Number(category)));
            });
            element.addEventListener("mousemove", (event) => {
                const point = getPoint(event);
                const isInsideGrid = point.every(Number.isFinite) && chart.containPixel({ gridIndex: 0 }, point);
                element.style.cursor = isInsideGrid ? "pointer" : "";
            });
            element.addEventListener("mouseleave", () => {
                element.style.cursor = "";
            });
            weekChartInteractions.set(chart, interaction);
        } else {
            interaction.selectWeek = selectWeek;
        }
    } catch (error) {
        console.error("Error in plotVDPVC:", error);
    }
}

function plotVDPVCWeekDays(chart, week) {
    const day_dist = week?.day;
    if (!day_dist || typeof day_dist !== "object") {
        showNoData(chart);
        return;
    }

    const dayKeys = Object.keys(day_dist).sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)));
    const values = dayKeys.map((dayKey) => Number(day_dist[dayKey]?.cnt) || 0);
    if (!hasChartData(values)) {
        showNoData(chart);
        return;
    }

    chart.setOption(
        {
            tooltip: {
                trigger: "axis",
                axisPointer: { type: "shadow" },
                formatter: (params) => {
                    const item = Array.isArray(params) ? params[0] : params;
                    const day = day_dist[dayKeys[item.dataIndex]];
                    const dateRange = formatTimestamp(day?.ts);
                    return `${item.axisValue}${dateRange ? `<br/>${dateRange}` : ""}<br/>${item.marker}${item.seriesName}: ${item.value}`;
                },
            },
            grid: {
                top: "5%",
                left: "5%",
                right: "5%",
                bottom: "5%",
                outerBoundsMode: "same",
                outerBoundsContain: "axisLabel",
            },
            xAxis: {
                type: "category",
                name: "Days",
                nameLocation: "middle",
                nameGap: 24,
                nameTextStyle: { fontSize: 10 },
                data: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                axisTick: { alignWithLabel: true },
                axisLabel: { fontSize: 8, hideOverlap: true },
            },
            yAxis: {
                type: "value",
                name: "Data Points",
                nameLocation: "middle",
                nameGap: 40,
                nameTextStyle: { fontSize: 10 },
                min: 0,
                axisLabel: { fontSize: 8 },
            },
            series: [
                {
                    name: "Data Points",
                    type: "bar",
                    data: values,
                    itemStyle: { color: "#1e88e5" },
                },
            ],
        },
        true,
    );
}

// Vital Distribution

//HR
function plotVDPHR(small_pie_hr, data_hr) {
    try {
        if (!small_pie_hr) return;

        const chart = getChart(small_pie_hr);
        if (!hasChartData([data_hr?.norm, data_hr?.brady, data_hr?.tachy])) {
            showNoData(chart);
            return;
        }

        const option = {
            title: {
                text: `Total: ${Number(data_hr?.tot) || 0}`,
                left: "center",
                top: "center",
                textStyle: {
                    fontSize: 14,
                    fontWeight: "normal",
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
                itemWidth: 10,
                itemHeight: 10,
                textStyle: {
                    fontSize: 10,
                },
                data: ["Tachycardia (>160)", "Normal (100-160)", "Bradycardia (<100)"],
            },
            series: [
                {
                    name: "Heart Rate",
                    type: "pie",
                    radius: ["60%", "85%"],
                    center: ["50%", "50%"],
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
                            value: Number(data_hr?.brady) || 0,
                            name: "Bradycardia (<100)",
                            itemStyle: { color: "#90caf9" },
                        },
                        {
                            value: Number(data_hr?.norm) || 0,
                            name: "Normal (100-160)",
                            itemStyle: { color: "#26a69a" },
                        },
                        {
                            value: Number(data_hr?.tachy) || 0,
                            name: "Tachycardia (>160)",
                            itemStyle: { color: "#ef5350" },
                        },
                    ],
                },
            ],
        };

        chart.setOption(option, true);
    } catch (error) {
        console.error("Error in plotVDPHR:", error);
    }
}

//SPO2
function plotVDPSPO2(small_pie_spo2, data_spo2) {
    try {
        if (!small_pie_spo2) return;

        const chart = getChart(small_pie_spo2);
        if (!hasChartData([data_spo2?.norm, data_spo2?.low])) {
            showNoData(chart);
            return;
        }

        const option = {
            title: {
                text: `Total: ${Number(data_spo2?.tot) || 0}`,
                left: "center",
                top: "center",

                textStyle: {
                    fontSize: 14,
                    fontWeight: "normal",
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
                itemWidth: 10,
                itemHeight: 10,
                textStyle: {
                    fontSize: 10,
                },
                data: ["Low (<95%)", "Normal (≥95%)"],
            },
            series: [
                {
                    name: "SpO₂",
                    type: "pie",
                    radius: ["60%", "85%"],
                    center: ["50%", "50%"],
                    avoidLabelOverlap: false,
                    label: {
                        show: false,
                        position: "center",
                    },
                    labelLine: {
                        show: false,
                    },
                    data: [
                        { value: Number(data_spo2?.low) || 0, name: "Low (<95%)", itemStyle: { color: "#90caf9" } },
                        {
                            value: Number(data_spo2?.norm) || 0,
                            name: "Normal (≥95%)",
                            itemStyle: { color: "#26a69a" },
                        },
                    ],
                },
            ],
        };

        chart.setOption(option, true);
    } catch (error) {
        console.error("Error in plotVDPSPO2:", error);
    }
}

// RR
function plotVDPRR(small_pie_rr, data_rr) {
    try {
        if (!small_pie_rr) return;

        const chart = getChart(small_pie_rr);
        if (!hasChartData([data_rr?.eup, data_rr?.brady, data_rr?.tachy])) {
            showNoData(chart);
            return;
        }

        const option = {
            title: {
                text: `Total: ${Number(data_rr?.tot) || 0}`,
                left: "center",
                top: "center",

                textStyle: {
                    fontSize: 14,
                    fontWeight: "normal",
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
                itemWidth: 10,
                itemHeight: 10,
                textStyle: {
                    fontSize: 10,
                },
                data: ["Tachypnea (>60)", "Eupnea (30 - 60)", "Bradypnea (<30)"],
            },
            series: [
                {
                    name: "Respiration Rate",
                    type: "pie",
                    radius: ["60%", "85%"],
                    center: ["50%", "50%"],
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
                            value: Number(data_rr?.eup) || 0,
                            name: "Eupnea (30 - 60)",
                            itemStyle: { color: "#26a69a" },
                        },
                        {
                            value: Number(data_rr?.brady) || 0,
                            name: "Bradypnea (<30)",
                            itemStyle: { color: "#90caf9" },
                        },
                        {
                            value: Number(data_rr?.tachy) || 0,
                            name: "Tachypnea (>60)",
                            itemStyle: { color: "#ef5350" },
                        },
                    ],
                },
            ],
        };

        chart.setOption(option, true);
    } catch (error) {
        console.error("Error in plotVDPRR:", error);
    }
}

// DBP
function plotVDPBP(small_pie_bp, data_bp) {
    if (!small_pie_bp) return;

    const chart = getChart(small_pie_bp);
    if (!hasChartData([data_bp?.low, data_bp?.norm, data_bp?.elv, data_bp?.h1, data_bp?.h2])) {
        showNoData(chart);
        return;
    }

    const data = [
        {
            value: Number(data_bp?.h2) || 0,
            name: "High (2)",
            itemStyle: { color: "#c62828" },
        },
        {
            value: Number(data_bp?.h1) || 0,
            name: "High (1)",
            itemStyle: { color: "#ef5350" },
        },
        {
            value: Number(data_bp?.elv) || 0,
            name: "Elevated",
            itemStyle: { color: "#ffb74d" },
        },
        {
            value: Number(data_bp?.norm) || 0,
            name: "Normal",
            itemStyle: { color: "#26a69a" },
        },
        {
            value: Number(data_bp?.low) || 0,
            name: "Lower than normal",
            itemStyle: { color: "#90caf9" },
        },
    ];
    const option = {
        title: {
            text: `Total: ${Number(data_bp?.tot) || 0}`,
            left: "center",
            top: "center",

            textStyle: {
                fontSize: 14,
                fontWeight: "normal",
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
            itemWidth: 10,
            itemHeight: 10,
            textStyle: {
                fontSize: 10,
            },
            data: data.map((d) => d.name),
        },
        series: [
            {
                name: "Blood Pressure",
                type: "pie",
                radius: ["60%", "85%"],
                center: ["50%", "50%"],
                avoidLabelOverlap: false,
                label: {
                    show: false,
                    position: "center",
                },
                labelLine: {
                    show: false,
                },
                data: data,
            },
        ],
    };

    chart.setOption(option, true);
}

// SBP
function plotVDPTEMP(small_pie_temp, data_temp) {
    if (!small_pie_temp) return;

    const chart = getChart(small_pie_temp);
    if (!hasChartData([data_temp?.low, data_temp?.norm, data_temp?.high])) {
        showNoData(chart);
        return;
    }
    const data = [
        {
            value: Number(data_temp?.high) || 0,
            name: "Higher than normal",
            itemStyle: { color: "#c62828" },
        },
        {
            value: Number(data_temp?.norm) || 0,
            name: "Normal",
            itemStyle: { color: "#26a69a" },
        },
        {
            value: Number(data_temp?.low) || 0,
            name: "Lower than normal",
            itemStyle: { color: "#90caf9" },
        },
    ];
    const option = {
        title: {
            text: `Total: ${Number(data_temp?.tot) || 0}`,
            left: "center",
            top: "center",

            textStyle: {
                fontSize: 14,
                fontWeight: "normal",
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
            itemWidth: 10,
            itemHeight: 10,
            textStyle: {
                fontSize: 10,
            },
            data: data.map((d) => d.name),
        },
        series: [
            {
                name: "Blood Pressure",
                type: "pie",
                radius: ["60%", "85%"],
                center: ["50%", "50%"],
                avoidLabelOverlap: false,
                label: {
                    show: false,
                    position: "center",
                },
                labelLine: {
                    show: false,
                },
                data: data,
            },
        ],
    };

    chart.setOption(option, true);
}

// Bland-Altman Plot
function plotVDA1(plot, data, otherValues, xAxisLabel, yAxisLabel) {
    try {
        if (!plot) return;

        const chart = getChart(plot);
        if (!data || !Array.isArray(data.pts) || !otherValues || !data.clf) {
            showNoData(chart);
            return;
        }

        const points = data.pts
            .filter((p) => p != null && p.x != null && p.y != null)
            .flatMap((p) => {
                const x = Number(p.x);
                if (!Number.isFinite(x)) return [];

                const yValues = String(p.y)
                    .split(",")
                    .map((v) => Number(v.trim()))
                    .filter(Number.isFinite); // keeps +ve, -ve, ignores junk

                return yValues.map((y) => [x, y]);
            });

        if (!hasChartData(points)) {
            showNoData(chart);
            return;
        }

        const xValues = points.map(([x]) => x);
        const mean = otherValues["Mean"];
        // const sd = otherValues["Standard deviation σ"];

        const lowerLimit = data.clf.lloa;
        const upperLimit = data.clf.uloa;
        // console.log("UPPER LOWER", upperLimit, lowerLimit);

        const minX = Math.min(...xValues);
        const maxX = Math.max(...xValues);
        // console.log("MIN MAX", minX, maxX);

        const option = {
            // title: {
            //   text: "",
            //   left: "center",
            // },
            tooltip: {
                trigger: "axis",
                axisPointer: {
                    type: "cross",
                },
                formatter(params) {
                    if (!params || !params.length) return "";

                    const lines = [];

                    // Group all scatter points (multiple y-values for same x) into one line
                    const scatterPoints = params.filter((p) => p && p.seriesType === "scatter" && p.value);

                    if (scatterPoints.length) {
                        const avg = scatterPoints[0].value[0];
                        const diffs = scatterPoints.map((p) => p.value[1]).join(", ");
                        lines.push(`Average: ${avg},<br/>Difference: ${diffs}`);
                    }

                    // Lines (mean and limits)
                    params
                        .filter((p) => p && p.seriesType === "line" && p.value != null)
                        .forEach((p) => {
                            const yVal = Array.isArray(p.value) ? p.value[1] : p.value;
                            lines.push(`<b>${p.seriesName}</b>: ${yVal}`);
                        });

                    return lines.join("<br/>");
                },
            },
            grid: {
                top: "5%",
                left: "5%",
                right: "5%",
                bottom: "20%",
                outerBoundsMode: "same",
                outerBoundsContain: "axisLabel",
            },
            dataZoom: [
                {
                    type: "inside",
                    xAxisIndex: 0,
                },
                {
                    type: "slider",
                    xAxisIndex: 0,
                },
                {
                    type: "inside",
                    yAxisIndex: 0,
                },
                {
                    type: "slider",
                    yAxisIndex: 0,
                },
            ],
            xAxis: {
                type: "value",
                name: xAxisLabel,
                nameLocation: "middle",
                nameGap: 30,
                min: minX,
                max: maxX,
                axisLine: {
                    onZero: false,
                },
                axisLabel: {
                    formatter: function (val) {
                        if (xAxisLabel === "Reference Temperature") return Number(val).toFixed(2);
                        return val;
                    },
                },
            },
            yAxis: {
                type: "value",
                name: yAxisLabel,
                nameLocation: "middle",
                nameGap: 40,
            },
            series: [
                {
                    name: "Data",
                    type: "scatter",
                    symbolSize: 6,
                    data: points,
                    itemStyle: {
                        color: "#1e88e5",
                    },
                },
                {
                    name: "Mean Difference",
                    type: "line",
                    data: [
                        [minX, mean],
                        [maxX, mean],
                    ],
                    showSymbol: false,
                    lineStyle: {
                        type: "solid",
                        color: "#26a69a",
                    },
                },
                {
                    name: "+1.96 SD",
                    type: "line",
                    data: [
                        [minX, upperLimit],
                        [maxX, upperLimit],
                    ],
                    showSymbol: false,
                    lineStyle: {
                        type: "dashed",
                        color: "#ef5350",
                    },
                },
                {
                    name: "-1.96 SD",
                    type: "line",
                    data: [
                        [minX, lowerLimit],
                        [maxX, lowerLimit],
                    ],
                    showSymbol: false,
                    lineStyle: {
                        type: "dashed",
                        color: "#ef5350",
                    },
                },
            ],
        };

        chart.setOption(option, true);
    } catch (error) {
        console.error("Error in plotVDA1:", error);
    }
}

// Correlation Plot
function plotVDA2(plot, data, xAxisLabel, yAxisLabel) {
    try {
        if (!plot) return;

        const chart = getChart(plot);
        if (!data || !Array.isArray(data.pts)) {
            showNoData(chart);
            return;
        }

        const points = data.pts
            .filter((p) => p != null && p.x != null && p.y != null)
            .flatMap((p) => {
                const x = Number(p.x);
                if (!Number.isFinite(x)) return [];

                const yValues = String(p.y)
                    .split(",")
                    .map((v) => Number(v.trim()))
                    .filter(Number.isFinite); // keeps +ve, -ve, ignores junk

                return yValues.map((y) => [x, y]);
            });

        if (!hasChartData(points)) {
            showNoData(chart);
            return;
        }
        const values = points.flat();
        const minVal = Math.min(...values);
        const maxVal = Math.max(...values);

        const option = {
            // title: {
            //   text: "Correlation Plot",
            //   left: "center",
            // },
            tooltip: {
                trigger: "axis",
                axisPointer: {
                    type: "cross",
                },
                formatter(params) {
                    if (!params || !params.length) return "";

                    const lines = [];

                    // Group all scatter points (multiple y-values for same x) into one line
                    const scatterPoints = params.filter((p) => p && p.seriesType === "scatter" && p.value);

                    if (scatterPoints.length) {
                        const ms = scatterPoints[0].value[0];
                        const reg = scatterPoints.map((p) => p.value[1]).join(", ");
                        lines.push(`Measure: ${ms},<br/>Reference: ${reg}`);
                    }

                    return lines.join("<br/>");
                },
            },
            grid: {
                top: "5%",
                left: "5%",
                right: "5%",
                bottom: "20%",
                outerBoundsMode: "same",
                outerBoundsContain: "axisLabel",
            },
            dataZoom: [
                {
                    type: "inside",
                    xAxisIndex: 0,
                },
                {
                    type: "slider",
                    xAxisIndex: 0,
                },
                {
                    type: "inside",
                    yAxisIndex: 0,
                },
                {
                    type: "slider",
                    yAxisIndex: 0,
                },
            ],
            xAxis: {
                type: "value",
                name: xAxisLabel,
                nameLocation: "middle",
                nameGap: 30,
                min: minVal,
                max: maxVal,
            },
            yAxis: {
                type: "value",
                name: yAxisLabel,
                nameLocation: "middle",
                nameGap: 40,
                min: minVal,
                max: maxVal,
            },
            series: [
                {
                    name: "Data",
                    type: "scatter",
                    symbolSize: 6,
                    data: points,
                    itemStyle: {
                        color: "#1e88e5",
                    },
                },
                {
                    name: "Identity Line",
                    type: "line",
                    data: [
                        [minVal, minVal],
                        [maxVal, maxVal],
                    ],
                    showSymbol: false,
                    lineStyle: {
                        type: "dashed",
                        color: "#91CC75",
                    },
                },
            ],
        };

        chart.setOption(option, true);
    } catch (error) {
        console.error("Error in plotVDA2:", error);
    }
}

// Error Distribution
function plotVDA3(plot, data, xAxisLabel, yAxisLabel) {
    try {
        if (!plot) return;

        const chart = getChart(plot);
        if (!data || !Array.isArray(data.bins) || !Array.isArray(data.vals)) {
            showNoData(chart);
            return;
        }

        // Each entry in vals is expected to be { me: "", sd: "" } or similar
        // Map each bin to its corresponding value (me) and error (sd)
        // If value > 0, bar to right; if < 0, bar to left
        // Show category labels on y-axis
        // Prepare bar data for 'me' (blue) and 'sd' (orange)
        const meData = data.vals.map((v) => {
            if (typeof v === "object" && v !== null) {
                return Number(v.me) || 0;
            } else {
                return Number(v) || 0;
            }
        });
        const sdData = data.vals.map((v) => {
            if (typeof v === "object" && v !== null) {
                return Number(v.sd) || 0;
            } else {
                return 0;
            }
        });

        if (data.bins.length === 0 || !hasChartData([meData, sdData])) {
            showNoData(chart);
            return;
        }

        const option = {
            tooltip: {
                trigger: "axis",
                textAlign: "left",
                extraCssText: "text-align:left;",
                axisPointer: {
                    type: "shadow",
                },
                formatter: function (params) {
                    // params is an array of series data
                    const idx = params[0].dataIndex;
                    const bin = data.bins[idx];
                    const v = data.vals[idx];
                    let me = v.me ? v.me : "-";
                    let sd = v.sd ? v.sd : "-";
                    let txt = `Category ${bin}`;
                    txt += `<br/><span style='color:#1976d2'>Mean</span>: ${me}`;
                    txt += `<br/><span style='color:#ff9800'>Standard Deviation</span>: ${sd}`;
                    return txt;
                },
            },
            legend: {
                data: ["Mean", "Standard Deviation"],
                top: 10,
                right: 10,
                orient: "horizontal",
            },
            grid: {
                top: "5%",
                right: "5%",
                left: "5%",
                bottom: "10%",
                outerBoundsMode: "same",
                outerBoundsContain: "axisLabel",
            },
            xAxis: {
                type: "value",
                name: yAxisLabel,
                position: "bottom",
                nameLocation: "middle",
                nameGap: 28,
                splitLine: {
                    lineStyle: {
                        type: "dashed",
                    },
                },
            },
            yAxis: {
                type: "category",
                name: "",
                axisLine: { show: true },
                axisLabel: { show: true },
                axisTick: { show: true },
                splitLine: { show: false },
                data: data.bins,
            },
            series: [
                {
                    name: "Mean",
                    type: "bar",
                    // label: {
                    //   show: true,
                    //   position: "right",
                    //   color: "#1976d2",
                    //   formatter: function (params) {
                    //     const v = data.vals[params.dataIndex];
                    //     return v && typeof v === "object" ? v.me : v;
                    //   },
                    // },
                    data: meData,
                    itemStyle: {
                        color: "#1976d2",
                    },
                },
                {
                    name: "Standard Deviation",
                    type: "bar",
                    // label: {
                    //   show: true,
                    //   position: "right",
                    //   color: "#ff9800",
                    //   formatter: function (params) {
                    //     const v = data.vals[params.dataIndex];
                    //     return v && typeof v === "object" ? v.sd : "";
                    //   },
                    // },
                    data: sdData,
                    itemStyle: {
                        color: "#ff9800",
                    },
                },
            ],
        };

        chart.setOption(option, true);
    } catch (error) {
        console.error("Error in plotVDA3:", error);
    }
}

// Error Histogram
function plotVDA4(plot, data, xAxisLabel, yAxisLabel) {
    try {
        if (!plot) return;

        const chart = getChart(plot);
        if (!data || !Array.isArray(data.bins) || !Array.isArray(data.vals)) {
            showNoData(chart);
            return;
        }

        const vals = data.vals.map((v) => Number(v) || 0);

        if (data.bins.length === 0 || !hasChartData(vals)) {
            showNoData(chart);
            return;
        }

        // console.log("vals", data);
        const option = {
            // title: {
            //   text: "Error Histogram",
            //   left: "center",
            // },
            tooltip: {
                trigger: "axis",
                axisPointer: {
                    type: "shadow",
                },
            },
            grid: {
                top: "5%",
                left: "5%",
                right: "5%",
                bottom: "18%",
                outerBoundsMode: "same",
                outerBoundsContain: "axisLabel",
            },
            xAxis: {
                type: "category",
                name: xAxisLabel,
                nameLocation: "middle",
                nameGap: 35,
                data: data.bins,
                axisLabel: {
                    hideOverlap: true,
                },
                // axisTick: { alignWithLabel: true },
            },
            yAxis: {
                type: "value",
                name: yAxisLabel,
                nameLocation: "middle",
                nameGap: 40,
                min: 0,
            },
            series: [
                {
                    name: yAxisLabel,
                    type: "bar",
                    data: vals,
                    itemStyle: {
                        color: "#ef5350",
                    },
                },
            ],
        };

        chart.setOption(option, true);
    } catch (error) {
        console.error("Error in plotVDA4:", error);
    }
}

// Box and Whisker Plot
function plotVDA5(plot, data, xAxisLabel) {
    try {
        if (!plot) return;

        const chart = getChart(plot);
        if (!Array.isArray(data) || data.length < 5 || !hasChartData(data)) {
            showNoData(chart);
            return;
        }
        // Ensure data is a single array of 5 values
        // if (!Array.isArray(data) || data.length !== 5) return;

        // console.log("Data for plotVDA5:", data);
        const option = {
            tooltip: {
                trigger: "item",
                axisPointer: {
                    type: "shadow",
                },
                formatter(params) {
                    if (!params || !params.data || !Array.isArray(params.data)) return "";
                    // console.log("Tooltip params for plotVDA5:", params);
                    const [, minimum, firstQuartile, median, thirdQuartile, maximum] = params.data;
                    return [`<b>${params.seriesName}</b>`, `Minimum: ${minimum}`, `First quartile (Q1): ${firstQuartile}`, `Median: ${median}`, `Third quartile (Q3): ${thirdQuartile}`, `Maximum: ${maximum}`].join("<br/>");
                },
            },
            grid: {
                top: "5%",
                left: "5%",
                right: "5%",
                bottom: "10%",
                outerBoundsMode: "same",
                outerBoundsContain: "axisLabel",
            },
            xAxis: {
                type: "value",
                min: data[0] - 5,
                max: data[4] + 5,
                name: xAxisLabel,
                nameLocation: "middle",
                nameGap: 30,
                axisLabel: {
                    formatter: function (val) {
                        return Number.isInteger(val) ? val : Number(val).toFixed(2);
                    },
                },
            },
            yAxis: {
                type: "category",
                data: [""],
                axisLine: { show: false },
                axisTick: { show: false },
                axisLabel: { show: false },
                splitLine: { show: false },
            },
            series: [
                {
                    name: "Box",
                    type: "boxplot",
                    data: [data],
                    itemStyle: {
                        color: "#42a5f5",
                        borderColor: "#1e88e5",
                    },
                    boxWidth: [40, 60],
                    // horizontal orientation is achieved by value xAxis and category yAxis
                },
            ],
        };
        chart.setOption(option, true);
    } catch (error) {
        console.error("Error in plotVDA5:", error);
    }
}

export { plotVDPVC, plotVDA1, plotVDA2, plotVDA3, plotVDA4, plotVDA5, plotVDPHR, plotVDPSPO2, plotVDPRR, plotVDPBP, plotVDPTEMP };
