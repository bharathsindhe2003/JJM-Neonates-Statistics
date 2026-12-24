import { database } from "../Firebase/config.js";
import { ref, query, orderByChild, get, equalTo } from "firebase/database";
import { getChartInstance } from "./Echarts/ChartUtils.js";
import { plotCohortSize, plotCohortAgeDistribution } from "./Echarts/plotCohortSection.js";
import { plotVDA1, plotVDPHR, plotVDPSPO2, plotVDPRR, plotVDPBP, plotVDPTEMP, plotVDA2, plotVDA3, plotVDPVC, plotVDA4, plotVDA5 } from "./Echarts/PlotVDAChart.js";
import processCohort from "./Compute/ComputeCohortSection.js";
import processVitalsAccuracySection from "./Compute/ComputeSectionVitalsAccuracySection.js";
import preProcess from "./Compute/PreProcess.js";

const VITAL_CHART_CONFIG = {
    HR: {
        idPrefix: "VDAHR",
        xAxisLabel1: "heart Rate in bpm",
        yAxisLabel1: "Error",
        xAxisLabel2: "Measured Heart Rate",
        yAxisLabel2: "Reference Heart Rate",
        xAxisLabel3: "",
        yAxisLabel3: "Heart Rate in bpm",
        xAxisLabel4: "Error in bpm",
        yAxisLabel4: "Samples",
        xAxisLabel5: "Error in bpm",
        yAxisLabel5: "Samples",
    },
    SPO2: {
        idPrefix: "VDASPO2",
        xAxisLabel1: "SPO2 in %",
        yAxisLabel1: "Error",
        xAxisLabel2: "Measured SPO2",
        yAxisLabel2: "Reference SPO2",
        xAxisLabel3: "",
        yAxisLabel3: "SPO2 in %",
        xAxisLabel4: "Error in %",
        yAxisLabel4: "Samples",
        xAxisLabel5: "Error in %",
        yAxisLabel5: "Samples",
    },
    RR: {
        idPrefix: "VDARR",
        xAxisLabel1: "Respiratory Rate in BrPM",
        yAxisLabel1: "Error",
        xAxisLabel2: "Measured Respiratory Rate",
        yAxisLabel2: "Reference Respiratory Rate",
        xAxisLabel3: "",
        yAxisLabel3: "Respiratory Rate in BrPM",
        xAxisLabel4: "Error in BrPM",
        yAxisLabel4: "Samples",
        xAxisLabel5: "Error in BrPM",
        yAxisLabel5: "Samples",
    },
    SBP: {
        idPrefix: "VDASBP",
        xAxisLabel1: "Refrence SBP",
        yAxisLabel1: "Error in mmHg",
        xAxisLabel2: "Measured SBP",
        yAxisLabel2: "Reference SBP",
        xAxisLabel3: "",
        yAxisLabel3: "SBP in mmHg",
        xAxisLabel4: "Error in mmHg",
        yAxisLabel4: "Samples",
        xAxisLabel5: "Error in mmHg",
        yAxisLabel5: "Samples",
    },
    DBP: {
        idPrefix: "VDADBP",
        xAxisLabel1: "Reference DBP",
        yAxisLabel1: "Error in mmHg",
        xAxisLabel2: "Measured DBP",
        yAxisLabel2: "Reference DBP",
        xAxisLabel3: "",
        yAxisLabel3: "DBP in mmHg",
        xAxisLabel4: "Error in mmHg",
        yAxisLabel4: "Samples",
        xAxisLabel5: "Error in mmHg",
        yAxisLabel5: "Samples",
    },
    TEMP: {
        idPrefix: "VDATEMP",
        xAxisLabel1: "Reference Temperature",
        yAxisLabel1: "Error in °C",
        xAxisLabel2: "Measured Temperature",
        yAxisLabel2: "Reference Temperature",
        xAxisLabel3: "",
        yAxisLabel3: "Temperature in °C",
        xAxisLabel4: "Error in °C",
        yAxisLabel4: "Samples",
        xAxisLabel5: "Error in °C",
        yAxisLabel5: "Samples",
    },
};

export default async function FetchDatafromFBV2(setSelectedVital) {
    try {
        // const doc_uid = localStorage.setItem("doc_uid");
        const doc_registerId = localStorage.getItem("doc_registerId");

        const patientsPath = "/patients";
        const patientsQuery = query(ref(database, patientsPath), orderByChild("docId"), equalTo(doc_registerId));
        const patientsSnapshot = await get(patientsQuery);
        const patientsData = {};
        const vitalsData = {};
        const icuSvasthyaRefPath = "/icu_svasthya_ref";
        if (patientsSnapshot.exists()) {
            const promises = [];

            patientsSnapshot.forEach((patient) => {
                const patientData = patient.val();
                const patientId = patient.key;

                // Store patient information
                patientsData[patientId] = {
                    age: patientData.age,
                    gender: patientData.gender,
                    docId: patientData.docId,
                };

                // Fetch individual patient vital records
                const patientVitalsRef = ref(database, `${icuSvasthyaRefPath}/${patientId}`);

                const promise = get(patientVitalsRef).then((snapshot) => {
                    if (snapshot.exists()) {
                        vitalsData[patientId] = snapshot.val();
                    } else {
                        console.log(`No vital data found for patient UUID: ${patientId}`);
                    }
                });

                promises.push(promise);
            });

            await Promise.all(promises);
            // console.log(patientsData, vitalsData);
            const preProcessData = preProcess(vitalsData, patientsData);

            // console.log("Data successfully fetched from Firebase.", preProcessData);
            Promise.all([computeSectionTrialCohortData(preProcessData), computeSectionVitalsAccuracySection(preProcessData, setSelectedVital)]);
        } else {
            console.log("No patients found.");
        }
        setupChartsResizeListener();
        return;
    } catch (error) {
        console.error("Error fetching data from Firebase:", error);
        return;
    }
}

function setupChartsResizeListener() {
    // Attach only once per page load
    if (window.__echartsResizeListenerAttached) return;
    window.__echartsResizeListenerAttached = true;

    const handleResize = () => {
        const containers = document.querySelectorAll(".echart-container");
        containers.forEach((el) => {
            const chart = getChartInstance(el);
            if (chart) {
                chart.resize();
            }
        });
    };

    window.addEventListener("resize", handleResize);
    // Trigger once so charts fit initial layout after render
    handleResize();
}
function computeSectionVitalsAccuracySection(data, setSelectedVital) {
    try {
        const vitalsAccuracySection = processVitalsAccuracySection(data);
        console.log("vitalsAccuracySection", vitalsAccuracySection);
        const getVitalMetrics = (vital, proportionLabel) => {
            const metrics = vitalsAccuracySection?.[vital];

            // data not ready for displaying.
            if (vital == "rr" || vital == "sbp" || vital == "dbp")
                return {
                    table: {
                        Mean: "--",
                        "Standard deviation σ": "--",
                        "Confidence Interval (for mean error)": "--",
                        "P value": "--",
                        "RMS Error": "--",
                        [proportionLabel]: "--",
                    },
                };

            return {
                weekDist: metrics?.weekDist,
                plot1: metrics?.plot1,
                plot2: metrics?.plot2,
                plot3: metrics?.plot3,
                plot4: metrics?.plot4,
                plot5: metrics?.plot5,
                plot6: metrics?.plot6,
                table: {
                    Mean: metrics?.table?.me ?? "--",
                    "Standard deviation σ": metrics?.table?.sd ?? "--",
                    "Confidence Interval (for mean error)": metrics?.table?.ci ?? "--",
                    "P value": metrics?.table?.pv ?? "--",
                    "RMS Error": metrics?.table?.rms ?? "--",
                    [proportionLabel]: metrics?.table?.prop ?? "--",
                },
            };
        };

        setSelectedVital({
            HR: getVitalMetrics("hr", "Proportion of samples within ±4 BPM"),
            SPO2: getVitalMetrics("spo2", "Proportion of samples within ±4 %"),
            RR: getVitalMetrics("rr", "Proportion of samples within ±2 BrPM "),
            SBP: getVitalMetrics("sbp", "Proportion of samples within ±8 mmHg"),
            DBP: getVitalMetrics("dbp", "Proportion of samples within ±8 mmHg"),
            TEMP: getVitalMetrics("temp", "Proportion of samples within ±0.5 °C"),
        });
    } catch (error) {
        console.error("Error in computeSectionVitalsAccuracySection", error);
    }
}

function computeSectionTrialCohortData(data) {
    try {
        const cohort = processCohort(data);
        Promise.all([plotCohortSize(document.getElementById("PCDNOP"), cohort.m_count, cohort.f_count), plotCohortAgeDistribution(document.getElementById("PCDADMF"), cohort.age_dist)]);
    } catch (error) {
        console.error("Error in computeSectionTrialCohortData:", error);
    }
}

export function renderSection3Charts(selectedVital, vdaMetrics) {
    const config = VITAL_CHART_CONFIG[selectedVital];
    if (!config) return;

    const metric = vdaMetrics?.[selectedVital];
    plotVDPVC(document.getElementById(`${config.idPrefix}0`), { week_dist: metric?.weekDist?.week });
    const distributionChart = document.getElementById(`${config.idPrefix}1`);
    const distribution = metric?.plot1;

    if (selectedVital === "HR") {
        plotVDPHR(distributionChart, {
            Normal: distribution?.norm,
            Bradycardia: distribution?.brady,
            Tachycardia: distribution?.tachy,
            Total: distribution?.tot,
        });
    } else if (selectedVital === "SPO2") {
        plotVDPSPO2(distributionChart, {
            Normal: distribution?.norm,
            Low: distribution?.low,
            Total: distribution?.tot,
        });
    } else if (selectedVital === "RR") {
        plotVDPRR(distributionChart, {
            Eupnea: distribution?.eup,
            Bradypnea: distribution?.brady,
            Tachypnea: distribution?.tachy,
            Total: distribution?.tot,
        });
    } else if (selectedVital === "SBP" || selectedVital === "DBP") {
        plotVDPBP(distributionChart, {
            "Lower than normal": distribution?.low,
            Normal: distribution?.norm,
            Elevated: distribution?.elv,
            "High (1)": distribution?.h1,
            "High (2)": distribution?.h2,
            Total: distribution?.tot,
        });
    } else if (selectedVital === "TEMP") {
        plotVDPTEMP(distributionChart, {
            "Lower than normal": distribution?.low,
            Normal: distribution?.norm,
            "Higher than normal": distribution?.high,
            Total: distribution?.tot,
        });
    }

    plotVDA1(document.getElementById(`${config.idPrefix}2`), metric?.plot2, metric?.table, config.xAxisLabel1, config.yAxisLabel1);
    plotVDA5(document.getElementById(`${config.idPrefix}3`), metric?.plot3, config.xAxisLabel4);
    plotVDA3(document.getElementById(`${config.idPrefix}4`), metric?.plot4, config.xAxisLabel4, config.yAxisLabel4);
    plotVDA4(document.getElementById(`${config.idPrefix}5`), metric?.plot5, config.xAxisLabel5, config.yAxisLabel5);
    plotVDA2(document.getElementById(`${config.idPrefix}6`), metric?.plot6, config.xAxisLabel2, config.yAxisLabel2);
}
