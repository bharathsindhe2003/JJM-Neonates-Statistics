import { database } from "../Firebase/config.js";
import { ref, query, limitToLast, get, orderByKey } from "firebase/database";
import { getChartInstance } from "./Echarts/ChartUtils.js";
import { plotVDPVC } from "./Echarts/VDP/PlotVDPcharts.js";
import { plotPCDNOP, plotPCDADMF } from "./Echarts/PCD/PlotPCDCharts.js";
import { plotVDA1, plotVDPHR, plotVDPSPO2, plotVDPRR, plotVDPBP, plotVDPTEMP, plotVDA2, plotVDA3, plotVDA4, plotVDA5 } from "./Echarts/VCA/PlotVDAChart.js";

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
export default async function FetchDatafromFB(setSelectedVital, setLastUpdated) {
    try {
        const path = "/jjm_dash_stats";
        const dashStatsQuery = query(ref(database, path), orderByKey(), limitToLast(1));

        const snapshot = await get(dashStatsQuery);

        const [maxKey, data] = Object.entries(snapshot.val() || {})[0]; // since we limited to last 1, this is the only key

        // Firebase key looks like a Unix timestamp in seconds (e.g., 1769587560)
        const tsSeconds = Number(maxKey);
        let formatted = String(maxKey);

        if (!Number.isNaN(tsSeconds)) {
            const dateTime = new Date(tsSeconds * 1000); // convert seconds to ms
            const pad = (n) => String(n).padStart(2, "0");
            const day = pad(dateTime.getDate());
            const month = pad(dateTime.getMonth() + 1);
            const year = String(dateTime.getFullYear()).slice(-2);
            const hours = pad(dateTime.getHours());
            const minutes = pad(dateTime.getMinutes());
            formatted = `${day}-${month}-${year} ${hours}:${minutes}`;
        }

        await Promise.all([setLastUpdated(formatted), computeSection1Data(data), computeSection2Data(data), computeSection3Data(data, setSelectedVital)]);

        // Ensure charts stay responsive on window resize
        setupChartsResizeListener();

        return data;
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

function computeSection1Data(data) {
    try {
        // const tgt = data?.ovr?.tgt ?? 2000; // target value (defaults to 2000)
        // const min_c = data?.ovr?.min_c; // min completion value for least-complete vital
        const week_dist = data?.ovr?.week;
        // plotVDPCOT(document.getElementById("VDPCOT"), { tgt, min_c });

        plotVDPVC(document.getElementById("VDPVC"), { week_dist }, document.getElementById("VDPVC-days"), document.getElementById("VDPVC-day-section"));
    } catch (error) {
        console.error("Error in computeSection1Data:", error);
    }
}
function computeSection2Data(data) {
    try {
        // Placeholder for Section 2 data computation logic
        plotPCDNOP(document.getElementById("PCDNOP"), {
            Male: data?.cohort?.m_count,
            Female: data?.cohort?.f_count,
            Total: data?.cohort?.m_count + data?.cohort?.f_count,
        });

        const data_adm = {
            "< 28 weeks": data?.cohort?.age_dist?.m?.g1,
            "28 to 31 weeks": data?.cohort?.age_dist?.m?.g2,
            "32 to 33 weeks": data?.cohort?.age_dist?.m?.g3,
            "34 to 36 weeks": data?.cohort?.age_dist?.m?.g4,
            "37 to 38 weeks": data?.cohort?.age_dist?.m?.g5,
            "39 to 40 weeks": data?.cohort?.age_dist?.m?.g6,
            ">= 41 weeks": data?.cohort?.age_dist?.m?.g7,
        };

        const data_adf = {
            "< 28 weeks": data?.cohort?.age_dist?.f?.g1,
            "28 to 31 weeks": data?.cohort?.age_dist?.f?.g2,
            "32 to 33 weeks": data?.cohort?.age_dist?.f?.g3,
            "34 to 36 weeks": data?.cohort?.age_dist?.f?.g4,
            "37 to 38 weeks": data?.cohort?.age_dist?.f?.g5,
            "39 to 40 weeks": data?.cohort?.age_dist?.f?.g6,
            ">= 41 weeks": data?.cohort?.age_dist?.f?.g7,
        };
        plotPCDADMF(document.getElementById("PCDADMF"), data_adm, data_adf);
    } catch (error) {
        console.error("Error in computeSection2Data:", error);
    }
}
export function renderSection3Charts(selectedVital, vdaMetrics) {
    const config = VITAL_CHART_CONFIG[selectedVital];
    if (!config) return;

    const metric = vdaMetrics?.[selectedVital];
    const categories = metric?.v_cats;

    if (selectedVital === "HR") {
        plotVDPHR(document.getElementById("VDAHR0"), {
            Normal: categories?.norm,
            Bradycardia: categories?.brady,
            Tachycardia: categories?.tachy,
            Total: categories?.tot,
        });
    } else if (selectedVital === "SPO2") {
        plotVDPSPO2(document.getElementById("VDASPO20"), {
            Normal: categories?.norm,
            Low: categories?.low,
            Total: categories?.tot,
        });
    } else if (selectedVital === "RR") {
        plotVDPRR(document.getElementById("VDARR0"), {
            Eupnea: categories?.eup,
            Bradypnea: categories?.brady,
            Tachypnea: categories?.tachy,
            Total: categories?.tot,
        });
    } else if (selectedVital === "SBP" || selectedVital === "DBP") {
        const chartId = selectedVital === "SBP" ? "VDASBP0" : "VDADBP0";
        plotVDPBP(document.getElementById(chartId), {
            "Lower than normal": categories?.low,
            Normal: categories?.norm,
            Elevated: categories?.elv,
            "High (1)": categories?.h1,
            "High (2)": categories?.h2,
            Total: categories?.tot,
        });
    } else if (selectedVital === "TEMP") {
        plotVDPTEMP(document.getElementById("VDATEMP0"), {
            "Lower than normal": categories?.low,
            Normal: categories?.norm,
            "Higher than normal": categories?.high,
            Total: categories?.tot,
        });
    }
    // plotVDA0(document.getElementById(`${config.idPrefix}0`), metric?.);
    plotVDA1(document.getElementById(`${config.idPrefix}1`), metric?.plots?.ba, metric?.table, config.xAxisLabel1, config.yAxisLabel1);
    plotVDA2(document.getElementById(`${config.idPrefix}2`), metric?.plots?.corr, config.xAxisLabel2, config.yAxisLabel2);
    plotVDA3(document.getElementById(`${config.idPrefix}3`), metric?.plots?.ed, config.xAxisLabel3, config.yAxisLabel3);
    plotVDA4(document.getElementById(`${config.idPrefix}4`), metric?.plots?.eh, config.xAxisLabel4, config.yAxisLabel4);
    plotVDA5(document.getElementById(`${config.idPrefix}5`), metric?.plots?.bwp, config.xAxisLabel5);
}

async function computeSection3Data(data, setSelectedVital) {
    try {
        // Plot table data for selected vital
        setSelectedVital({
            HR: {
                table: {
                    Mean: data?.acc_metrics?.hr?.table?.me || "--",
                    "Standard deviation σ": data?.acc_metrics?.hr?.table?.sd || "--",
                    "Confidence Interval (for mean error)": data?.acc_metrics?.hr?.table?.ci || "--",
                    "P value": data?.acc_metrics?.hr?.table?.pv || "--",
                    "RMS Error": data?.acc_metrics?.hr?.table?.rms || "--",
                    "Proportion of samples within ±4 BPM": data?.acc_metrics?.hr?.table?.prop || "--",
                },
                plots: data?.acc_metrics?.hr?.plots,
                v_cats: data?.acc_metrics?.hr?.v_cats,
            },
            SPO2: {
                table: {
                    Mean: data?.acc_metrics?.spo2?.table?.me || "--",
                    "Standard deviation σ": data?.acc_metrics?.spo2?.table?.sd || "--",
                    "Confidence Interval (for mean error)": data?.acc_metrics?.spo2?.table?.ci || "--",
                    "P value": data?.acc_metrics?.spo2?.table?.pv || "--",
                    "RMS Error": data?.acc_metrics?.spo2?.table?.rms || "--",
                    "Proportion of samples within ±4 %": data?.acc_metrics?.spo2?.table?.prop || "--",
                },
                plots: data?.acc_metrics?.spo2?.plots,
                v_cats: data?.acc_metrics?.spo2?.v_cats,
            },
            RR: {
                table: {
                    Mean: data?.acc_metrics?.rr?.table?.me || "--",
                    "Standard deviation σ": data?.acc_metrics?.rr?.table?.sd || "--",
                    "Confidence Interval (for mean error)": data?.acc_metrics?.rr?.table?.ci || "--",
                    "P value": data?.acc_metrics?.rr?.table?.pv || "--",
                    "RMS Error": data?.acc_metrics?.rr?.table?.rms || "--",
                    "Proportion of samples within ±2 BrPM ": data?.acc_metrics?.rr?.table?.prop || "--",
                },
                plots: data?.acc_metrics?.rr?.plots,
                v_cats: data?.acc_metrics?.rr?.v_cats,
            },
            SBP: {
                table: {
                    Mean: data?.acc_metrics?.sbp?.table?.me || "--",
                    "Standard deviation σ": data?.acc_metrics?.sbp?.table?.sd || "--",
                    "Confidence Interval (for mean error)": data?.acc_metrics?.sbp?.table?.ci || "--",
                    "P value": data?.acc_metrics?.sbp?.table?.pv || "--",
                    "RMS Error": data?.acc_metrics?.sbp?.table?.rms || "--",
                    "Proportion of samples within ±8 mmHg": data?.acc_metrics?.sbp?.table?.prop || "--",
                },
                plots: data?.acc_metrics?.sbp?.plots,
                v_cats: data?.acc_metrics?.sbp?.v_cats,
            },
            DBP: {
                table: {
                    Mean: data?.acc_metrics?.dbp?.table?.me || "--",
                    "Standard deviation σ": data?.acc_metrics?.dbp?.table?.sd || "--",
                    "Confidence Interval (for mean error)": data?.acc_metrics?.dbp?.table?.ci || "--",
                    "P value": data?.acc_metrics?.dbp?.table?.pv || "--",
                    "RMS Error": data?.acc_metrics?.dbp?.table?.rms || "--",
                    "Proportion of samples within ±8 mmHg": data?.acc_metrics?.dbp?.table?.prop || "--",
                },
                plots: data?.acc_metrics?.dbp?.plots,
                v_cats: data?.acc_metrics?.dbp?.v_cats,
            },
            TEMP: {
                table: {
                    Mean: data?.acc_metrics?.temp?.table?.me || "--",
                    "Standard deviation σ": data?.acc_metrics?.temp?.table?.sd || "--",
                    "Confidence Interval (for mean error)": data?.acc_metrics?.temp?.table?.ci || "--",
                    "P value": data?.acc_metrics?.temp?.table?.pv || "--",
                    "RMS Error": data?.acc_metrics?.temp?.table?.rms || "--",
                    "Proportion of samples within ±0.5 °C": data?.acc_metrics?.temp?.table?.prop || "--",
                },
                plots: data?.acc_metrics?.temp?.plots,
                v_cats: data?.acc_metrics?.temp?.v_cats,
            },
        });
    } catch (error) {
        console.error("Error in computeSection3Data:", error);
    }
}
