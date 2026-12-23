// MUI Imports
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
// Custom Components
import Heading from "./UI/Heading";
import LastUpdated from "./UI/LastUpdated";
import { getChartInstance } from "../Services/Dashboard/Echarts/ChartUtils.js";

function clearDailyProgression() {
    const daySection = document.getElementById("VDPVC-day-section");
    const dayChartElement = document.getElementById("VDPVC-days");
    if (daySection) daySection.style.display = "none";
    if (dayChartElement) getChartInstance(dayChartElement)?.clear();
}

export default function Section1({ lastUpdated }) {
    return (
        <Box
            id="section1"
            sx={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                gap: 2,
                p: { xs: 1.5, sm: 2 },
                pt: 4,
                mb: 4,
                scrollMarginTop: { xs: 190, sm: 110 },
                border: "1px solid #C8D8EA",
                boxShadow: "0 10px 34px rgba(0,69,139,0.08)",
                borderRadius: 3,
                background: "linear-gradient(145deg, #FFFFFF 0%, #F6F9FC 70%, #EDF4FA 100%)",
            }}
        >
            {/* Section heading on top border */}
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
                <Heading text="Clinical Trial Progress" size="h5" type="main" />
            </Box>
            <Box sx={{ mb: 0.5 }} />
            {/* Trial progression row */}

            <Box
                sx={{
                    display: "flex",
                    flexDirection: { xs: "column", md: "row" },
                }}
            >
                {/* Full-width progression chart */}
                <Box
                    sx={{
                        width: "100%",
                        flexBasis: "100%",
                        flexGrow: 1,
                        minWidth: 0,
                    }}
                >
                    <Box
                        sx={{
                            position: "relative",
                            border: 1,
                            borderColor: "#C8D8EA",
                            borderRadius: 2,
                            // p: 2,
                            pt: 2,
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "stretch",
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
                            <Heading text="Trial Progression" size="subtitle1" type="normal" />
                        </Box>
                        <Tooltip title="Clear daily chart">
                            <IconButton
                                aria-label="Clear daily chart"
                                onClick={clearDailyProgression}
                                size="small"
                                sx={{
                                    position: "absolute",
                                    top: 6,
                                    right: 8,
                                    zIndex: 1,
                                    bgcolor: "background.paper",
                                    color: "primary.main",
                                    "&:hover": { bgcolor: "action.hover" },
                                }}
                            >
                                <RestartAltIcon fontSize="small" />
                            </IconButton>
                        </Tooltip>
                        <Box
                            id="VDPVC"
                            className="echart-container"
                            sx={{
                                minHeight: { xs: 200, sm: 240 },
                                width: "100%",
                                p: { xs: 0.5, sm: 1 },
                            }}
                        />
                        <Box id="VDPVC-day-section" sx={{ display: "none", width: "100%" }}>
                            <Box sx={{ textAlign: "center", mt: 2 }}>
                                <Heading text="Daily Trial Progression" size="subtitle1" type="normal" />
                            </Box>
                            <Box
                                id="VDPVC-days"
                                className="echart-container"
                                sx={{
                                    minHeight: { xs: 200, sm: 240 },
                                    width: "100%",
                                    p: { xs: 0.5, sm: 1 },
                                }}
                            />
                        </Box>
                    </Box>
                </Box>
            </Box>

            <Box sx={{ mb: 0.5 }} />

            <LastUpdated lastUpdated={lastUpdated} />
        </Box>
    );
}
