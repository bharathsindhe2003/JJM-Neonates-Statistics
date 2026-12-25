import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import TableComponent from "./TableComponent";
import Heading from "./Heading";
import { getChartInstance } from "../../Services/Dashboard/Echarts/ChartUtils.js";

export default function PLotVDA({ id, table_data, data, isVisible = true, isDailyChartVisible = false, onDailyChartReset }) {
    const layout = [
        { name: "Clinical Trial Progress", idNumber: 0 },
        { name: "Vital Distribution", idNumber: 1 },
        { name: "Bland-Altman Plot", idNumber: 2 },
        { name: "Box and Whisker Plot", idNumber: 3 },
        { name: "Error Distribution", idNumber: 4 },
        { name: "Error Histogram", idNumber: 5 },
        { name: "Correlation Plot", idNumber: 6 },
    ];

    if (!isVisible) return null;

    const chartLayout = layout.slice(1);
    const barChart = layout[0];
    const resetDailyChart = () => {
        getChartInstance(document.getElementById(id + "day"))?.clear();
        onDailyChartReset?.();
    };

    return (
        <Box id={id} sx={{ display: "block" }}>
            <Box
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
                    <Heading text={barChart.name} size="subtitle1" type="normal" />
                </Box>
                {isDailyChartVisible && (
                    <IconButton aria-label="Reset daily chart" title="Reset daily chart" onClick={resetDailyChart} sx={{ position: "absolute", top: 8, right: 8, zIndex: 1, color: "primary.main" }}>
                        <RestartAltIcon />
                    </IconButton>
                )}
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
                <Box
                    id={id + "day-container"}
                    sx={{
                        display: isDailyChartVisible ? "block" : "none",
                        width: "100%",
                        height: { xs: 300, sm: 400 },
                    }}
                >
                    <Box
                        id={id + "day"}
                        className="echart-container"
                        sx={{
                            width: "100%",
                            height: "100%",
                            p: { xs: 0.5, sm: 1 },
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
