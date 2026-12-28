import { useEffect } from "react";
import Box from "@mui/material/Box";
import TableComponent from "./TableComponent";
import Heading from "./Heading";
import { getChartInstance } from "../../Services/Dashboard/Echarts/ChartUtils.js";

export default function PLotVDA({ id, table_data, data, isVisible = true, isDailyChartVisible = false, dailyWeekLabel = "" }) {
    const layout = [
        { name: "Weekly Data Points", idNumber: 0 },
        { name: "Vital Distribution", idNumber: 1 },
        { name: "Bland-Altman Plot", idNumber: 2 },
        { name: "Box and Whisker Plot", idNumber: 3 },
        { name: "Error Distribution", idNumber: 4 },
        { name: "Error Histogram", idNumber: 5 },
        { name: "Correlation Plot", idNumber: 6 },
    ];

    useEffect(() => {
        const frameId = requestAnimationFrame(() => {
            [id + "0", id + "day"].forEach((chartId) => {
                const element = document.getElementById(chartId);
                if (element?.clientWidth && element.clientHeight) {
                    getChartInstance(element)?.resize();
                }
            });
        });
        return () => cancelAnimationFrame(frameId);
    }, [id, isDailyChartVisible, isVisible]);

    if (!isVisible) return null;

    const chartLayout = layout.slice(1);
    const barChart = layout[0];
    const chartPanelSx = {
        position: "relative",
        mt: 2,
        minWidth: 0,
        minHeight: { xs: 300, sm: 400 },
        border: 1,
        borderRadius: 2,
        borderColor: "#C8D8EA",
        backgroundColor: "#FFFFFF",
        boxShadow: "0 6px 20px rgba(0,69,139,0.05)",
    };
    const dailyChartHeading = dailyWeekLabel ? `${dailyWeekLabel} - Daily Data Points` : "Daily Data Points";

    return (
        <Box id={id} sx={{ display: "block" }}>
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: isDailyChartVisible ? { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))" } : "1fr",
                    gap: 2,
                }}
            >
                <Box sx={chartPanelSx}>
                    <Box
                        sx={{
                            position: "absolute",
                            top: 0,
                            left: "50%",
                            transform: "translate(-50%, -50%)",
                            px: 1.5,
                            bgcolor: "background.paper",
                            borderRadius: 2,
                        }}
                    >
                        <Heading text={barChart.name} size="subtitle1" type="normal" />
                    </Box>
                    <Box
                        id={id + barChart.idNumber}
                        className="echart-container"
                        sx={{
                            width: "100%",
                            height: { xs: 300, sm: 400 },
                            p: { xs: 0.5, sm: 1 },
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                        }}
                    />
                </Box>
                <Box sx={{ ...chartPanelSx, display: isDailyChartVisible ? "block" : "none" }}>
                    <Box
                        sx={{
                            position: "absolute",
                            top: 0,
                            left: "50%",
                            transform: "translate(-50%, -50%)",
                            px: 1.5,
                            bgcolor: "background.paper",
                            borderRadius: 2,
                        }}
                    >
                        <Heading text={dailyChartHeading} size="subtitle1" type="normal" />
                    </Box>
                    <Box
                        id={id + "day"}
                        className="echart-container"
                        sx={{
                            width: "100%",
                            height: { xs: 300, sm: 400 },
                            p: { xs: 0.5, sm: 1 },
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                        }}
                    />
                </Box>
            </Box>
            <Box
                sx={{
                    width: "100%",
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))" },
                    marginLeft: "auto",
                    marginRight: "auto",
                    gap: 2,
                    mt: 2,
                }}
            >
                <TableComponent data={table_data} />
                <TableComponent data={data} header={"Clinical Trials Accuracy"} />
            </Box>
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))" },
                    gap: 2,
                    mt: 2,
                }}
            >
                {chartLayout.map((item, idx) => {
                    const isOdd = chartLayout.length % 2 === 1;
                    const isLast = idx === chartLayout.length - 1;
                    return (
                        <Box
                            key={item.idNumber}
                            sx={{
                                position: "relative",
                                mt: 2,
                                minWidth: 0,
                                minHeight: { xs: 300, sm: 400 },
                                border: 1,
                                borderRadius: 2,
                                borderColor: "#C8D8EA",
                                backgroundColor: "#FFFFFF",
                                boxShadow: "0 6px 20px rgba(0,69,139,0.05)",
                                ...(isOdd &&
                                    isLast && {
                                        gridColumn: { xs: "auto", sm: "1 / span 2" },
                                        justifySelf: "center",
                                        width: { xs: "100%", sm: "50%" },
                                    }),
                            }}
                        >
                            <Box
                                sx={{
                                    position: "absolute",
                                    top: 0,
                                    left: "50%",
                                    transform: "translate(-50%, -50%)",
                                    px: 1.5,
                                    bgcolor: "background.paper",
                                    borderRadius: 2,
                                }}
                            >
                                <Heading text={item.name} size="subtitle1" type="normal" />
                            </Box>
                            <Box
                                id={id + item.idNumber}
                                className="echart-container"
                                sx={{
                                    width: "100%",
                                    height: { xs: 300, sm: 400 },
                                    p: { xs: 0.5, sm: 1 },
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                }}
                            ></Box>
                        </Box>
                    );
                })}
            </Box>
        </Box>
    );
}
