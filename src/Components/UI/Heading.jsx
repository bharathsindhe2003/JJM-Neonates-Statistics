import Typography from "@mui/material/Typography";
import getHeadingIcon from "./GetHeading";

export default function Heading({ text, size, type = "normal" }) {
    const Icon = getHeadingIcon(text);
    // `type` can be "main" or "normal"
    const styles = {
        main: {
            fontWeight: 700,
            color: "rgb(0, 69, 139)",
            textTransform: "uppercase",
            letterSpacing: "1px",
            lineHeight: 1.2,
            fontSize: { xs: "0.9rem", sm: size === "h5" ? "1.25rem" : "1rem" },
        },
        normal: {
            fontWeight: 650,
            color: "#355267",
            letterSpacing: "0.1px",
            fontSize: { xs: "0.78rem", sm: "1rem" },
        },
    };

    return (
        <Typography
            variant={size} // h5, h6 etc.
            component="div"
            gutterBottom
            sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 0.75,
                whiteSpace: "nowrap",
                ...styles[type],
            }}
        >
            {Icon && <Icon aria-hidden="true" sx={{ fontSize: "1em", flexShrink: 0, color: "primary.main" }} />}
            {text}
        </Typography>
    );
}
