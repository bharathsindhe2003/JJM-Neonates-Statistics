import { useState, useEffect } from "react";
import FetchDatafromFB from "../Services/Dashboard/FetchData";

// MUI Imports
import Box from "@mui/material/Box";
import Backdrop from "@mui/material/Backdrop";
import CircularProgress from "@mui/material/CircularProgress";

// Custom UI componentes
import Section1 from "../Components/Section1";
import Section2 from "../Components/Section2";
import Section3 from "../Components/Section3";
import Navbar from "../Components/UI/Navbar";
import Footer from "../Components/UI/Footer";
export default function Page2() {
    const [vdaMetrics, setVdaMetrics] = useState(null);
    const [selectedVital, setSelectedVital] = useState("HR");
    const [lastUpdated, setLastUpdated] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        async function getExcelData() {
            setLoading(true);
            await FetchDatafromFB(setVdaMetrics, setLastUpdated);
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
            {/* section 0: heading*/}
            <Navbar />
            {/* section 1 */}
            <Section1 lastUpdated={lastUpdated} />
            {/* section 3 */}
            <Section3 selectedVital={selectedVital} onVitalChange={handleVitalChange} vdaMetrics={vdaMetrics} lastUpdated={lastUpdated} />
            {/* section 2 */}
            <Section2 lastUpdated={lastUpdated} />
            <Footer />
        </Box>
    );
}
