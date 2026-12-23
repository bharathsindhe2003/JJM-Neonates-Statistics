import { createElement } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import getHeadingIcon from "./GetHeading";

export default function TableComponent({ data, header }) {
    const HeaderIcon = header ? getHeadingIcon(header) : null;
    const rows = data ? Object.entries(data) : [];
    let displayHeader = header;
    let tableRows = rows;
    let headerRow = null;

    if (!header && rows.length > 0) {
        // Use the first row as the header if no header prop is provided
        const [firstLabel, firstValue] = rows[0];
        headerRow = [firstLabel, firstValue];
        tableRows = rows.slice(1);
    }

    return (
        <TableContainer component={Paper} sx={{ p: { xs: 0.25, sm: 0.5 } }}>
            <Table sx={{ width: "100%" }} size="small" aria-label="vitals accuracy table">
                <TableHead>
                    {displayHeader ? (
                        <TableRow>
                            <TableCell
                                colSpan={2}
                                align="center"
                                sx={{
                                    backgroundColor: "#222",
                                    color: "white",
                                    fontWeight: "bold",
                                    fontSize: 16,
                                }}
                            >
                                {HeaderIcon &&
                                    createElement(HeaderIcon, {
                                        "aria-hidden": "true",
                                        sx: { mr: 0.75, verticalAlign: "middle", fontSize: "1em" },
                                    })}
                                {displayHeader}
                            </TableCell>
                        </TableRow>
                    ) : headerRow ? (
                        <TableRow sx={{ backgroundColor: "#222" }}>
                            <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                                {(() => {
                                    const HeaderRowIcon = getHeadingIcon(headerRow[0]);
                                    return HeaderRowIcon ? (
                                        <HeaderRowIcon
                                            aria-hidden="true"
                                            sx={{
                                                mr: 0.75,
                                                verticalAlign: "middle",
                                                fontSize: "1em",
                                            }}
                                        />
                                    ) : null;
                                })()}
                                {headerRow[0]}
                            </TableCell>
                            <TableCell align="right" sx={{ color: "white", fontWeight: "bold" }}>
                                {headerRow[1]}
                            </TableCell>
                        </TableRow>
                    ) : null}
                </TableHead>
                <TableBody>
                    {tableRows.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={2} align="center">
                                No data available
                            </TableCell>
                        </TableRow>
                    ) : (
                        tableRows.map(([label, value]) => (
                            <TableRow key={label}>
                                <TableCell component="th" scope="row">
                                    {(() => {
                                        const RowIcon = getHeadingIcon(label);
                                        return RowIcon ? (
                                            <RowIcon
                                                aria-hidden="true"
                                                sx={{
                                                    mr: 0.75,
                                                    verticalAlign: "middle",
                                                    fontSize: "1em",
                                                }}
                                            />
                                        ) : null;
                                    })()}
                                    {label}
                                </TableCell>
                                <TableCell align="right">{value}</TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </TableContainer>
    );
}
