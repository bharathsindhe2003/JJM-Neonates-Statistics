import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Heading from "./UI/Heading";
import PLotVDA from "./UI/PlotVDA";
// import LastUpdated from "./UI/LastUpdated";
import { renderSection3Charts } from "../Services/Dashboard/FetchData_V2";

export default function VitalsAccuracySection({ selectedVital, onVitalChange, vdaMetrics }) {
    const [isDailyChartVisible, setIsDailyChartVisible] = useState(false);
    const [dailyWeekLabel, setDailyWeekLabel] = useState("");
    const vitals = ["HR", "SPO2", "RR", "SBP", "DBP", "TEMP"];
    const currentIndex = Math.max(0, vitals.indexOf(selectedVital));
    const reference_vitals = {
        HR: {
            "Medical Regulatory Standard": "ISO 80601-2-61:2017",
            "RMS Error": "< 4%",
        },
        SPO2: {
            "Medical Regulatory Standard": "ISO 80601-2-61:2017",
            "RMS Error": "< 4%",
        },
        RR: {
            "Medical Regulatory Standard": "IEC 60601-2-27",
            "RMS Error": "< 2BrPM",
        },
        SBP: {
            "Medical Regulatory Standard": "NIBP: ISO 81060-3:2022",
            "Mean Error": "< +/- 5mmHg",
            SD: "< 8 mmHg",
        },
        DBP: {
            "Medical Regulatory Standard": "NIBP: ISO 81060-3:2022",
            "Mean Error": "< +/- 5mmHg",
            SD: "< 8 mmHg",
        },
        TEMP: {
            "Medical Regulatory Standard": "ISO 80601-2-61:2017",
            "RMS Error": "< 0.1°C",
        },
    };

    useEffect(() => {
        const controller = new AbortController();
        renderSection3Charts(
            selectedVital,
            vdaMetrics,
            (isVisible, weekLabel) => {
                setIsDailyChartVisible(isVisible);
                if (weekLabel) setDailyWeekLabel(weekLabel);
            },
            controller.signal,
        ).catch((error) => {
            console.error("Error rendering vitals accuracy charts:", error);
        });

        return () => controller.abort();
    }, [selectedVital, vdaMetrics]);

    return (
        <Box
            id="section3"
            sx={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                gap: 2,
                p: { xs: 1.5, sm: 2 },
                pt: 4,
                mb: 2,
                scrollMarginTop: { xs: 190, sm: 110 },
                border: "1px solid #C8D8EA",
                background: "linear-gradient(145deg, #FFFFFF 0%, #F6F9FC 70%, #EDF4FA 100%)",
                boxShadow: "0 10px 34px rgba(0,69,139,0.08)",
                borderRadius: 3,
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
                {/* First box: heading */}
                <Heading text="Vitals accuracy & Clinical Trial Progress" size="h5" type="main" />
            </Box>
            {/* Row 1: single pie chart */}
            <Box
                sx={{
                    display: "flex",
                    //  display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    border: "1px solid #C8D8EA",
                    borderRadius: 3,
                    p: { xs: 1, sm: 2 },
                }}
            >
                <Box
                    sx={{
                        width: "100%",
                        textAlign: "center",
                        alignItems: "center",
                        position: "relative",
                    }}
                >
                    <Box
                        sx={{
                            mb: 2,
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: 2,
                        }}
                    >
                        {/* spacer to keep layout stable; tabs are positioned overlapping the border */}
                        <Box sx={{ flex: 1 }} />
                    </Box>
                    {/* Centered tabs overlapping the border of this inner container */}
                    <Box
                        sx={{
                            position: { xs: "relative", sm: "absolute" },
                            top: { xs: "auto", sm: 0 },
                            left: { xs: "auto", sm: "50%" },
                            transform: { xs: "none", sm: "translate(-50%, -50%)" },
                            width: { xs: "100%", sm: "auto" },
                            maxWidth: "calc(100% - 16px)",
                            mx: { xs: "auto", sm: 0 },
                            mb: { xs: 1, sm: 0 },
                            bgcolor: "background.paper",
                            px: 1,
                            borderRadius: 2,
                            zIndex: 3,
                            boxShadow: 0,
                        }}
                    >
                        <Tabs
                            value={currentIndex}
                            onChange={(_, newIndex) => {
                                onVitalChange({
                                    target: { value: vitals[newIndex] ?? vitals[0] },
                                });
                            }}
                            variant="scrollable"
                            scrollButtons="auto"
                            aria-label="Vitals Tabs"
                            sx={{
                                "& .MuiTab-root": {
                                    textTransform: "none",
                                    fontWeight: 700,
                                    color: "#60777D",
                                    minWidth: { xs: 58, sm: 72 },
                                },
                                "& .Mui-selected": { color: "rgb(0, 69, 139)" },
                                "& .MuiTabs-indicator": {
                                    backgroundColor: "rgb(0, 69, 139)",
                                    height: 3,
                                    borderRadius: 3,
                                },
                            }}
                        >
                            {vitals.map((vital) => (
                                <Tab key={vital} label={vital} />
                            ))}
                        </Tabs>
                    </Box>
                    {/* <Box sx={{ height: 20 }} /> */}
                    <Box
                        id="VDA"
                        sx={{
                            width: "100%",
                            overflow: "hidden",
                            mt: { xs: 0, sm: "2rem" },
                        }}
                    >
                        <Box sx={{ width: "100%" }}>
                            <Box sx={{ flex: `0 0 ${100 / vitals.length}%`, minWidth: 0 }}>
                                <PLotVDA id="VDAHR" table_data={reference_vitals.HR} data={vdaMetrics?.HR?.table} isVisible={selectedVital === "HR"} isDailyChartVisible={isDailyChartVisible} dailyWeekLabel={dailyWeekLabel} />
                            </Box>
                            <Box sx={{ flex: `0 0 ${100 / vitals.length}%`, minWidth: 0 }}>
                                <PLotVDA id="VDASPO2" table_data={reference_vitals.SPO2} data={vdaMetrics?.SPO2?.table} isVisible={selectedVital === "SPO2"} isDailyChartVisible={isDailyChartVisible} dailyWeekLabel={dailyWeekLabel} />
                            </Box>
                            <Box sx={{ flex: `0 0 ${100 / vitals.length}%`, minWidth: 0 }}>
                                <PLotVDA id="VDARR" table_data={reference_vitals.RR} data={vdaMetrics?.RR?.table} isVisible={selectedVital === "RR"} isDailyChartVisible={isDailyChartVisible} dailyWeekLabel={dailyWeekLabel} />
                            </Box>
                            <Box sx={{ flex: `0 0 ${100 / vitals.length}%`, minWidth: 0 }}>
                                <PLotVDA id="VDASBP" table_data={reference_vitals.SBP} data={vdaMetrics?.SBP?.table} isVisible={selectedVital === "SBP"} isDailyChartVisible={isDailyChartVisible} dailyWeekLabel={dailyWeekLabel} />
                            </Box>
                            <Box sx={{ flex: `0 0 ${100 / vitals.length}%`, minWidth: 0 }}>
                                <PLotVDA id="VDADBP" table_data={reference_vitals.DBP} data={vdaMetrics?.DBP?.table} isVisible={selectedVital === "DBP"} isDailyChartVisible={isDailyChartVisible} dailyWeekLabel={dailyWeekLabel} />
                            </Box>
                            <Box sx={{ flex: `0 0 ${100 / vitals.length}%`, minWidth: 0 }}>
                                <PLotVDA id="VDATEMP" table_data={reference_vitals.TEMP} data={vdaMetrics?.TEMP?.table} isVisible={selectedVital === "TEMP"} isDailyChartVisible={isDailyChartVisible} dailyWeekLabel={dailyWeekLabel} />
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Box>
            {/* <LastUpdated lastUpdated={lastUpdated} /> */}
        </Box>
    );
}
