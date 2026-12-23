import { getChart, hasChartData, showNoData } from "../ChartUtils.js";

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

function plotVDPVC(main_bar, data, day_bar, day_container) {
    try {
        if (!main_bar) return;

        const chart = getChart(main_bar);
        const dayChart = day_bar ? getChart(day_bar) : null;
        if (day_container) day_container.style.display = "none";
        if (dayChart) dayChart.clear();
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
                top: "10%",
                left: "1%",
                right: "3%",
                bottom: "5%",
                containLabel: true,
            },
            xAxis: {
                type: "category",
                name: "Weeks",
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
                min: 0,
                axisLabel: {
                    fontSize: 8,
                },
            },
            series: [
                {
                    name: "Data Points",
                    type: "bar",
                    data: values,
                    cursor: "pointer",
                    itemStyle: {
                        color: "#1e88e5",
                    },
                },
            ],
        };

        chart.setOption(option, true);
        chart.on("click", (params) => {
            if (params.componentType !== "series" || params.seriesType !== "bar" || !dayChart) return;

            const weekKey = weekKeys[params.dataIndex];
            const selectedWeek = week_dist[weekKey];
            if (!selectedWeek) return;

            if (day_container) day_container.style.display = "block";
            plotVDPVCWeekDays(dayChart, selectedWeek, `Week ${params.dataIndex + 1}`);
            dayChart.resize();
        });
    } catch (error) {
        console.error("Error in plotVDPVC:", error);
    }
}

function plotVDPVCWeekDays(chart, week, weekLabel) {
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
            title: {
                text: `${weekLabel} - Daily Data Points`,
                left: "center",
                textStyle: { fontSize: 14, fontWeight: "normal" },
            },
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
                top: "20%",
                left: "1%",
                right: "3%",
                bottom: "5%",
                containLabel: true,
            },
            xAxis: {
                type: "category",
                name: "Days",
                data: dayKeys.map((_, index) => `Day ${index + 1}`),
                axisTick: { alignWithLabel: true },
                axisLabel: { fontSize: 8, hideOverlap: true },
            },
            yAxis: {
                type: "value",
                name: "Data Points",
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

export {
    //  plotVDPCOT,
    plotVDPVC,
};
