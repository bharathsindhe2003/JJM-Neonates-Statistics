export default function preProcess(vitalsData, patientsData) {
    function getGender(gender) {
        if (!gender) return "";

        const value = String(gender).trim().toLowerCase();

        if (["m", "male"].includes(value)) return "M";
        if (["f", "female"].includes(value)) return "F";

        return "O";
    }
    function validateNumeric(value) {
        if (value === null || value === undefined || value === "") {
            return "";
        }

        if (typeof value === "string") {
            value = value.trim();
            if (!value) return "";

            const match = value.match(/^([-+]?(?:\d+(?:\.\d*)?|\.\d+))\s*[A-Za-z%°]*$/);
            if (match) value = match[1];
        }

        if (["0", "00", "0/0", "00/00", "--°C"].includes(value) || value === 0) {
            return "";
        }

        const numericValue = Number(value);
        return Number.isFinite(numericValue) ? numericValue : value;
    }
    const records = [];

    try {
        if (!vitalsData || typeof vitalsData !== "object" || !patientsData || typeof patientsData !== "object") {
            console.log("Vital data or patient data is missing or invalid.");
            return records;
        }

        Object.entries(patientsData).forEach(([patient, patientInfo]) => {
            if (!vitalsData[patient]) {
                console.log(`No vital data found for patient UUID: ${patient}`);
                return;
            }

            if (!patientInfo || typeof patientInfo !== "object") {
                console.log(`Invalid patient information for patient UUID: ${patient}`);
                return;
            }

            if (!("age" in patientInfo)) {
                console.log(`Age information missing for patient UUID: ${patient}`);
                return;
            }

            if (!("gender" in patientInfo)) {
                console.log(`Gender information missing for patient UUID: ${patient}`);
                return;
            }

            if (!("docId" in patientInfo)) {
                console.log(`docId information missing for patient UUID: ${patient}`);
                return;
            }

            const patientVitals = vitalsData[patient];

            if (!patientVitals || typeof patientVitals !== "object") {
                console.log(`Invalid vital data for patient UUID: ${patient}`);
                return;
            }

            Object.entries(patientVitals).forEach(([timestamp, timestampData]) => {
                if (!timestampData || typeof timestampData !== "object") return;

                const record = {
                    ts: timestamp,
                    uid: patient,
                    age: patientInfo.age,
                    gender: getGender(patientInfo.gender),
                    docId: patientInfo.docId,

                    hr: validateNumeric(timestampData.hr ?? ""),
                    ref_hr: validateNumeric(timestampData.ref_hr ?? ""),
                    spo2: validateNumeric(timestampData.spo2 ?? ""),
                    ref_spo2: validateNumeric(timestampData.ref_spo2 ?? ""),
                    bp: validateNumeric(timestampData.bp ?? ""),
                    ref_bp: validateNumeric(timestampData.ref_bp ?? ""),
                    rr: validateNumeric(timestampData.rr ?? ""),
                    ref_rr: validateNumeric(timestampData.ref_rr ?? ""),
                    temp: validateNumeric(timestampData.temp ?? ""),
                    ref_temp: validateNumeric(timestampData.ref_temp ?? ""),
                };

                const vitalKeys = ["hr", "ref_hr", "spo2", "ref_spo2", "bp", "ref_bp", "rr", "ref_rr", "temp", "ref_temp"];

                // Skip records where all vital values are empty
                if (vitalKeys.every((key) => record[key] === "" || record[key] === null)) {
                    return;
                }

                records.push(record);
            });
        });

        return records;
    } catch (error) {
        console.error("An exception occurred while preprocessing data:", error);
        return records;
    }
}
