import logo from "../../assets/logo2.png";
import LogoutIcon from "@mui/icons-material/Logout";
import Logout from "../../Services/Login/Logout";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
// MUI Imports
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
export default function Navbar() {
    const navigate = useNavigate();
    const [activeSection, setActiveSection] = useState("section1");

    const scrollToSection = (id) => {
        const el = document.getElementById(id);
        if (el) {
            const offset = window.innerWidth < 600 ? 180 : 96;
            const y = el.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top: y, behavior: "smooth" });
        }
    };

    useEffect(() => {
        const elements = Array.from(document.querySelectorAll("#section1, #section2, #section3"));
        if (!elements.length) return;

        const updateActiveSection = () => {
            const activationPoint = window.innerHeight * 0.35;
            const sectionsAboveActivationPoint = elements
                .map((element) => ({
                    id: element.id,
                    top: element.getBoundingClientRect().top,
                }))
                .filter((section) => section.top <= activationPoint);

            setActiveSection(sectionsAboveActivationPoint.length ? sectionsAboveActivationPoint.reduce((active, section) => (section.top > active.top ? section : active)).id : elements[0].id);
        };

        updateActiveSection();
        window.addEventListener("scroll", updateActiveSection, { passive: true });
        window.addEventListener("resize", updateActiveSection);
        return () => {
            window.removeEventListener("scroll", updateActiveSection);
            window.removeEventListener("resize", updateActiveSection);
        };
    }, []);
    const sectionLinks = [
        { id: "section1", label: "Overview" },
        { id: "section3", label: "Accuracy" },
        { id: "section2", label: "Cohort" },
    ];

    return (
        <Box
            sx={{
                position: "sticky",
                top: { xs: 8, sm: 16 },
                zIndex: 1100,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: { xs: 0.5, sm: 0 },
                mb: 3,
                px: { xs: 1.25, sm: 2 },
                py: 1,
                borderRadius: 3,
                border: "1px solid rgba(255,255,255,0.16)",
                backgroundColor: "rgb(0, 69, 139)",
                color: "#ffffff",
                boxShadow: "0 10px 30px rgba(18,61,73,0.18)",
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                }}
            >
                <Box
                    component="img"
                    src={logo}
                    alt="SVASTHYa logo"
                    sx={{
                        height: { xs: 34, sm: 40 },
                        width: { xs: 34, sm: 40 },
                        borderRadius: 1,
                        objectFit: "contain",
                    }}
                />
                <Typography
                    variant="h6"
                    sx={{
                        fontWeight: 700,
                        letterSpacing: 1.5,
                        textTransform: "uppercase",
                        fontSize: { xs: "0.95rem", sm: "1.25rem" },
                    }}
                >
                    SVASTHYA
                    <sup
                        style={{
                            fontSize: "0.55em",
                            marginLeft: "0.15rem",
                        }}
                    >
                        TM
                    </sup>
                </Typography>
            </Box>
            {/* Section tabs */}

            <Box
                component="nav"
                aria-label="Dashboard sections"
                sx={{
                    display: "flex",
                    width: { xs: "100%", sm: "auto" },
                    overflowX: "auto",
                    gap: 0.5,
                    pt: 0.5,
                    pb: 0.25,
                    order: { xs: 3, sm: 0 },
                }}
            >
                {sectionLinks.map((section) => (
                    <Button
                        key={section.id}
                        // variant="outlined"
                        color="inherit"
                        aria-current={activeSection === section.id ? "location" : undefined}
                        onClick={() => {
                            setActiveSection(section.id);
                            scrollToSection(section.id);
                        }}
                        sx={{
                            flex: "1 0 auto",
                            minWidth: 82,
                            textTransform: "none",
                            fontWeight: 700,
                            borderRadius: 3,
                            borderColor: "rgba(255,255,255,0.78)",
                            "&:hover": {
                                borderColor: "#ffffff",
                                backgroundColor: "rgba(255,255,255,0.12)",
                            },
                            ...(activeSection === section.id && {
                                backgroundColor: "#ffffff",
                                color: "rgb(0, 69, 139)",
                                borderColor: "#ffffff",
                                "&:hover": {
                                    backgroundColor: "#EAF3FB",
                                    borderColor: "#EAF3FB",
                                },
                            }),
                        }}
                    >
                        {section.label}
                    </Button>
                ))}
            </Box>
            <Button
                variant="outlined"
                color="inherit"
                onClick={() => {
                    Logout(navigate);
                }}
                sx={{
                    borderColor: "rgba(255,255,255,0.78)",
                    color: "#ffffff",
                    textTransform: "none",
                    fontWeight: 500,
                    px: { xs: 1, sm: 2.5 },
                    "&:hover": {
                        borderColor: "#BBDEFB",
                        backgroundColor: "rgba(187,222,251,0.15)",
                    },
                }}
            >
                <LogoutIcon sx={{ mr: 1 }} />
            </Button>
        </Box>
    );
}
