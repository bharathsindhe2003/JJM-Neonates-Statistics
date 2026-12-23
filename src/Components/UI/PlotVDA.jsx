import Box from "@mui/material/Box";
import TableComponent from "./TableComponent";
import Heading from "./Heading";
export default function PLotVDA({ id, table_data, data, isVisible = true }) {
    const layout = [
        { name: "Vital Distribution", idNumber: 0 },
        { name: "Bland-Altman Plot", idNumber: 1 },
        { name: "Box and Whisker Plot", idNumber: 5 },
        { name: "Error Distribution", idNumber: 3 },
        { name: "Error Histogram", idNumber: 4 },
        { name: "Correlation Plot", idNumber: 2 },
    ];

    if (!isVisible) return null;

    return (
        <Box id={id} sx={{ display: "block" }}>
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
                {layout.map((item, idx) => {
                    const isOdd = layout.length % 2 === 1;
                    const isLast = idx === layout.length - 1;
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
