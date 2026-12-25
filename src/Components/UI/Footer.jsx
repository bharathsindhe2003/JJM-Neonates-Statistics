import { Box, Typography } from "@mui/material";

export default function Footer() {
    return (
        <Box
            component="footer"
            sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                justifyContent: "space-between",
                alignItems: { xs: "flex-start", sm: "center" },
                gap: { xs: 0.5, sm: 0 },
                mt: 3,
                px: { xs: 1, sm: 2 },
                py: 1.5,
                borderTop: "1px solid #DDE8E6",
                color: "text.secondary",
            }}
        >
            <Typography variant="body2" color="text.secondary">
                © Copyright Samasti Health Technologies Ltd. All Rights Reserved
            </Typography>
            <Typography variant="body2" color="text.secondary">
                Version 0.1.1
            </Typography>
        </Box>
    );
}
