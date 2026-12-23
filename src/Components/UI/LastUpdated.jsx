import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export default function LastUpdated({ lastUpdated }) {
    return (
        <Box sx={{ textAlign: "right", px: 0.5 }}>
            <Typography variant="caption" sx={{ color: "#6C8185", letterSpacing: "0.2px" }}>
                Last Updated: {lastUpdated}
            </Typography>
        </Box>
    );
}
