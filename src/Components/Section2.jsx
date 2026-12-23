import Box from "@mui/material/Box";
import Heading from "./UI/Heading";
import LastUpdated from "./UI/LastUpdated";

export default function Section2({ lastUpdated }) {
    return (
        <Box
            id="section2"
            sx={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                gap: 2,
                p: { xs: 1.5, sm: 2 },
                pt: 4,
                mb: 2,
                scrollMarginTop: { xs: 190, sm: 110 },
                background: "linear-gradient(145deg, #FFFFFF 0%, #F6F9FC 70%, #EDF4FA 100%)",
                border: "1px solid #C8D8EA",
                borderRadius: 3,
                boxShadow: "0 10px 34px rgba(0,69,139,0.08)",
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
                <Heading text="Trial Cohort" size="h5" type="main" />
            </Box>
            <Box sx={{ mb: 0.5 }} />
            {/* Row 1 & 2: side by side (30% / 70%) */}
            <Box
                sx={{
                    display: "flex",
                    flexDirection: { xs: "column", md: "row" },
                    gap: 2,
                }}
            >
                {/* First: 30% width */}
                <Box
                    sx={{
                        flexBasis: { xs: "100%", md: "20%" },
                        flexGrow: 0,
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
                            justifyContent: "center",
                            alignItems: "center",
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
                            <Heading text="Cohort size" size="subtitle1" type="normal" />
                        </Box>
                        <Box
                            id="PCDNOP"
                            className="echart-container"
                            sx={{
                                width: "100%",
                                minHeight: { xs: 200, sm: 240 },
                                p: { xs: 0.5, sm: 1 },
                            }}
                        />
                    </Box>
                </Box>

                {/* Second: 70% width */}
                <Box
                    sx={{
                        flexBasis: { xs: "100%", md: "80%" },
                        flexGrow: 0,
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
                            justifyContent: "center",
                            alignItems: "center",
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
                            <Heading text="Cohort age distribution" size="subtitle1" type="normal" />
                        </Box>
                        <Box
                            id="PCDADMF"
                            className="echart-container"
                            sx={{
                                width: "100%",
                                minHeight: { xs: 200, sm: 240 },
                                p: { xs: 0.5, sm: 1 },
                            }}
                        />
                    </Box>
                </Box>
            </Box>
            <LastUpdated lastUpdated={lastUpdated} />
        </Box>
    );
}
