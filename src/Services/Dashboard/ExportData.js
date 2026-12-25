import XLSX from "xlsx-js-style";

const columns = [
    ["ts", "Timestamp"],
    ["uid", "Patient UUID"],
    ["age", "Age"],
    ["gender", "Gender"],
    ["docId", "Doctor Registration ID"],
    ["hr", "Heart Rate (bpm)"],
    ["ref_hr", "Reference Heart Rate (bpm)"],
    ["spo2", "SpO₂ (%)"],
    ["ref_spo2", "Reference SpO₂ (%)"],
    ["bp", "Blood Pressure (mmHg)"],
    ["ref_bp", "Reference Blood Pressure (mmHg)"],
    ["rr", "Respiratory Rate (breaths/min)"],
    ["ref_rr", "Reference Respiratory Rate (breaths/min)"],
    ["temp", "Temperature (°C)"],
    ["ref_temp", "Reference Temperature (°C)"],
];

const cellBorder = {
    top: { style: "thin", color: { rgb: "D9E1F2" } },
    bottom: { style: "thin", color: { rgb: "D9E1F2" } },
    left: { style: "thin", color: { rgb: "D9E1F2" } },
    right: { style: "thin", color: { rgb: "D9E1F2" } },
};

export default function downloadDashboardData(data) {
    const worksheet = XLSX.utils.aoa_to_sheet([
        columns.map(([, label]) => label),
        ...data.map((record) => columns.map(([key]) => record[key] ?? "")),
    ]);
    const range = XLSX.utils.decode_range(worksheet["!ref"]);

    for (let row = range.s.r; row <= range.e.r; row += 1) {
        for (let column = range.s.c; column <= range.e.c; column += 1) {
            const cellAddress = XLSX.utils.encode_cell({ r: row, c: column });
            const cell = worksheet[cellAddress] || { t: "s", v: "" };
            cell.s = {
                border: cellBorder,
                ...(row === range.s.r && { font: { bold: true } }),
            };
            worksheet[cellAddress] = cell;
        }
    }

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Vitals Data");
    XLSX.writeFile(workbook, "neonatal-vitals-data.xlsx");
}
