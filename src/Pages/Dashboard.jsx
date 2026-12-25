import { useState, useEffect } from "react";
import FetchDatafromFBV2 from "../Services/Dashboard/FetchData_V2.js";

// MUI Imports
import Box from "@mui/material/Box";
import Backdrop from "@mui/material/Backdrop";
import CircularProgress from "@mui/material/CircularProgress";

// Custom UI componentes
// import Section1 from "../Components/Section1";
import TrialCohortSection from "../Components/TrialCohortSection";
import VitalsAccuracySection from "../Components/VitalsAccuracySection";
import Navbar from "../Components/UI/Navbar";
import Footer from "../Components/UI/Footer";
export default function Page2() {
    const [vdaMetrics, setVdaMetrics] = useState(null);
    const [dashboardData, setDashboardData] = useState([]);
    const [selectedVital, setSelectedVital] = useState("HR");
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        async function getExcelData() {
            setLoading(true);
            const data = await FetchDatafromFBV2(setVdaMetrics);
            setDashboardData(data);
            setLoading(false);
        }
        getExcelData();
    }, []);

    const handleVitalChange = (event) => {
        setSelectedVital(event.target.value);
    };
    return (
        <Box
            sx={{
                px: { xs: 1.25, sm: 2, lg: 3 },
                py: { xs: 1.25, sm: 2 },
                minHeight: "100vh",
                background: "radial-gradient(circle at 8% 2%, rgba(0,69,139,0.12), transparent 22rem), radial-gradient(circle at 92% 18%, rgba(77,130,184,0.10), transparent 18rem), linear-gradient(135deg, #EEF4FA 0%, #F7F9FC 52%, #EAF1F8 100%)",
            }}
        >
            <Backdrop sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }} open={loading}>
                <CircularProgress color="inherit" />
            </Backdrop>
            <Navbar dashboardData={dashboardData} />
            <VitalsAccuracySection selectedVital={selectedVital} onVitalChange={handleVitalChange} vdaMetrics={vdaMetrics} />
            <TrialCohortSection />
            <Footer />
        </Box>
    );
}
