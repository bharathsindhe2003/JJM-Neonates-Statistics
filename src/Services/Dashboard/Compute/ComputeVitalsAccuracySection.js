export default function processVitalsAccuracySection(data) {
    const VALID_SPO2_TS = 1797273000;
    const VALID_HR_TS = 1796841000;
    const VALID_RR_TS = 1798050600;

    function parseBloodPressure(value) {
        if (typeof value !== "string") return [null, null];

        const parts = value.split("/");
        if (parts.length !== 2 || parts.some((part) => part.trim() === "")) return [null, null];

        const [systolic, diastolic] = parts.map(Number);
        return Number.isFinite(systolic) && Number.isFinite(diastolic) ? [systolic, diastolic] : [null, null];
    }

    function countWeekDist(dateTimeList) {
        try {
            if (!Array.isArray(dateTimeList) || dateTimeList.length === 0) {
                return {};
            }

            const dailyData = {};

            for (const dtStr of dateTimeList) {
                try {
                    let dt;

                    // Parse Unix timestamp or date string
                    const timestamp = Number(dtStr.ts);

                    if (dtStr.ts !== null && dtStr.ts !== "" && Number.isFinite(timestamp)) {
                        dt = new Date(timestamp * 1000);
                    } else {
                        // DD/MM/YYYY HH:mm:ss or MM/DD/YYYY HH:mm:ss
                        const parts = String(dtStr.ts)
                            .trim()
                            .match(/^(\d{1,2})\/(\d{1,2})\/(\d{4}) (\d{2}):(\d{2}):(\d{2})$/);

                        if (!parts) {
                            throw new Error("Invalid datetime format");
                        }

                        const [, first, second, year, hour, minute, secondValue] = parts;

                        // Try DD/MM/YYYY first, then MM/DD/YYYY
                        const dayFirst = new Date(Number(year), Number(second), Number(first), Number(hour), Number(minute), Number(secondValue));

                        const monthFirst = new Date(Number(year), Number(first), Number(second), Number(hour), Number(minute), Number(secondValue));

                        const isValidDate = (date, day, month) => date.getFullYear() === Number(year) && date.getMonth() === month - 1 && date.getDate() === day && date.getHours() === Number(hour) && date.getMinutes() === Number(minute) && date.getSeconds() === Number(secondValue);

                        if (isValidDate(dayFirst, Number(first), Number(second))) {
                            dt = dayFirst;
                        } else if (isValidDate(monthFirst, Number(second), Number(first))) {
                            dt = monthFirst;
                        } else {
                            throw new Error("Invalid date");
                        }
                    }

                    if (Number.isNaN(dt.getTime())) {
                        throw new Error("Invalid datetime");
                    }

                    const day = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate());

                    const dayEpoch = Math.floor(day.getTime() / 1000);

                    dailyData[dayEpoch] = (dailyData[dayEpoch] || 0) + 1;
                } catch (error) {
                    console.warn(`Skipping invalid datetime string: ${dtStr}`, error);
                }
            }

            if (Object.keys(dailyData).length === 0) {
                return {};
            }

            // Group records by calendar week (Monday to Sunday)
            const weeks = {};

            for (const [dayEpoch, count] of Object.entries(dailyData)) {
                const day = new Date(Number(dayEpoch) * 1000);

                const weekday = (day.getDay() + 6) % 7;

                const monday = new Date(day.getFullYear(), day.getMonth(), day.getDate() - weekday);

                const weekEpoch = Math.floor(monday.getTime() / 1000);

                if (!weeks[weekEpoch]) {
                    weeks[weekEpoch] = {};
                }

                weeks[weekEpoch][weekday] = { cnt: count };
            }

            const result = { week: {} };

            // Sort weeks chronologically
            const sortedWeeks = Object.keys(weeks)
                .map(Number)
                .sort((a, b) => a - b);

            sortedWeeks.forEach((weekEpoch, weekIndex) => {
                const monday = new Date(weekEpoch * 1000);

                const sunday = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + 6);

                const weekStart = Math.floor(monday.getTime() / 1000);

                const weekEnd = Math.floor(new Date(sunday.getFullYear(), sunday.getMonth(), sunday.getDate() + 1).getTime() / 1000) - 1;

                const weekCount = Object.values(weeks[weekEpoch]).reduce((sum, dayData) => sum + dayData.cnt, 0);

                const weekKey = `w${weekIndex + 1}`;

                const weekResult = {
                    ts: `${weekStart} - ${weekEnd}`,
                    cnt: weekCount,
                    day: {},
                };

                // Monday (d1) to Sunday (d7)
                for (let dayIndex = 0; dayIndex < 7; dayIndex++) {
                    const currentDay = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + dayIndex);

                    const nextDay = new Date(currentDay.getFullYear(), currentDay.getMonth(), currentDay.getDate() + 1);

                    const currentEpoch = Math.floor(currentDay.getTime() / 1000);
                    const nextEpoch = Math.floor(nextDay.getTime() / 1000) - 1;

                    const dayData = weeks[weekEpoch][dayIndex] || {};

                    weekResult.day[`d${dayIndex + 1}`] = {
                        ts: `${currentEpoch} - ${nextEpoch}`,
                        cnt: dayData.cnt || 0,
                    };
                }

                result.week[weekKey] = weekResult;
            });

            return result;
        } catch (error) {
            console.error("Error grouping datetime strings:", error);
            return {};
        }
    }

    function calculateTableValAndPlot2(data, label) {
        function calculateToleranceProportion(diffs, tolerance) {
            if (!diffs.length || tolerance === undefined) return 0;

            const withinTolerance = diffs.filter((diff) => Math.abs(diff) <= tolerance).length;

            return (withinTolerance / diffs.length) * 100;
        }
        function studentTCDF(t, df) {
            if (df <= 0) return NaN;

            const x = df / (df + t * t);
            const ib = regularizedIncompleteBeta(x, df / 2, 0.5);

            if (t >= 0) return 1 - 0.5 * ib;

            return 0.5 * ib;
        }

        function regularizedIncompleteBeta(x, a, b) {
            if (x <= 0) return 0;
            if (x >= 1) return 1;

            const bt = Math.exp(logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log1p(-x));

            if (x < (a + 1) / (a + b + 2)) {
                return (bt * betaContinuedFraction(x, a, b)) / a;
            }

            return 1 - (bt * betaContinuedFraction(1 - x, b, a)) / b;
        }

        function betaContinuedFraction(x, a, b) {
            const maxIterations = 200;
            const epsilon = 3e-14;
            const fpMin = 1e-300;

            const qab = a + b;
            const qap = a + 1;
            const qam = a - 1;

            let c = 1;
            let d = 1 - (qab * x) / qap;

            if (Math.abs(d) < fpMin) d = fpMin;

            d = 1 / d;
            let h = d;

            for (let m = 1; m <= maxIterations; m++) {
                const m2 = 2 * m;

                let aa = (m * (b - m) * x) / ((qam + m2) * (a + m2));

                d = 1 + aa * d;
                if (Math.abs(d) < fpMin) d = fpMin;

                c = 1 + aa / c;
                if (Math.abs(c) < fpMin) c = fpMin;

                d = 1 / d;
                h *= d * c;

                aa = (-(a + m) * (qab + m) * x) / ((a + m2) * (qap + m2));

                d = 1 + aa * d;
                if (Math.abs(d) < fpMin) d = fpMin;

                c = 1 + aa / c;
                if (Math.abs(c) < fpMin) c = fpMin;

                d = 1 / d;

                const delta = d * c;
                h *= delta;

                if (Math.abs(delta - 1) < epsilon) break;
            }

            return h;
        }

        function logGamma(z) {
            const coefficients = [676.5203681218851, -1259.1392167224028, 771.3234287776531, -176.6150291621406, 12.507343278686905, -0.13857109526572012, 9.984369578019572e-6, 1.5056327351493116e-7];

            if (z < 0.5) {
                return Math.log(Math.PI) - Math.log(Math.sin(Math.PI * z)) - logGamma(1 - z);
            }

            z -= 1;

            let x = 0.9999999999998099;

            for (let i = 0; i < coefficients.length; i++) {
                x += coefficients[i] / (z + i + 1);
            }

            const t = z + coefficients.length - 0.5;

            return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
        }
        function formatPlot2Statistics(diffs, pts, proportion) {
            const n = diffs.length;

            if (n === 0) {
                return [
                    { me: "0.0", sd: "0.0", ci: "0.0", pv: "1.0", prop: proportion },
                    { clf: { lloa: 0, uloa: 0 }, pts },
                ];
            }

            // Mean error
            const mean = diffs.reduce((sum, x) => sum + x, 0) / n;

            // Sample standard deviation
            let variance = 0;
            let sd = 0;

            if (n > 1) {
                variance = diffs.reduce((sum, x) => sum + (x - mean) ** 2, 0) / (n - 1);
                sd = Math.sqrt(variance);
            }

            let ciLower = 0;
            let ciUpper = 0;
            let pValue = 1;
            let rms = 0;

            if (n > 1 && sd > 0) {
                // 95% CI (normal approximation)
                const z = 1.959963984540054;
                const marginError = z * (sd / Math.sqrt(n));

                ciUpper = mean + marginError;
                ciLower = mean - marginError;

                // Two-tailed one-sample t-test
                const df = n - 1;
                const standardError = Math.sqrt(variance / n);
                const tStat = Math.abs(mean / standardError);

                pValue = 2 * studentTCDF(-tStat, df);

                // Root Mean Square Error
                rms = Math.sqrt(diffs.reduce((sum, d) => sum + d ** 2, 0) / n);
            }

            // Bland–Altman limits of agreement
            const lloa = mean - 1.96 * sd;
            const uloa = mean + 1.96 * sd;

            // Formatting
            const round2 = (value) => Number(value.toFixed(2));

            const table = {
                me: String(round2(mean)),
                sd: String(round2(sd)),
                ci: `${round2(ciLower)} to ${round2(ciUpper)} @ CL 95%`,
                pv: pValue < 0.01 ? "< 0.01" : String(Number(pValue.toFixed(4))),
                rms: String(round2(rms)),
                prop: `${proportion.toFixed(2)}%`,
            };

            const ba = {
                clf: {
                    lloa,
                    uloa,
                },
                pts,
            };

            return [table, ba];
        }
        try {
            const pts = [];
            const diffs = [];

            // Bland–Altman plot points
            for (const item of data) {
                try {
                    const val = Number(item.value);
                    const refVal = Number(item.ref_value);

                    if (!Number.isFinite(val) || !Number.isFinite(refVal)) continue;

                    const diff = val - refVal;
                    const avg = (val + refVal) / 2;

                    pts.push({ x: avg, y: diff });
                    diffs.push(diff);
                } catch {
                    continue;
                }
            }

            // Tolerance calculation
            const toleranceMap = {
                HR: 4,
                SPO2: 4,
                RR: 2,
                SBP: 8,
                DBP: 8,
                TEMP: 0.5,
            };

            const tolerance = toleranceMap[label?.toUpperCase()];
            const proportion = calculateToleranceProportion(diffs, tolerance);

            return formatPlot2Statistics(diffs, pts, proportion);
        } catch (error) {
            console.error("Error calculating Bland-Altman statistics:", error);
            return [{}, { clf: { lloa: 0, uloa: 0 }, pts: [] }];
        }
    }

    function calculatePlot6(data) {
        const pts = [];

        for (const item of data) {
            try {
                const val = Number(item.value);
                const refVal = Number(item.ref_value);

                if (!Number.isFinite(val) || !Number.isFinite(refVal)) continue;

                pts.push({
                    x: val,
                    y: refVal,
                });
            } catch {
                continue;
            }
        }

        return { pts };
    }

    function calculatePlot1(data, vital) {
        function toFloat(value) {
            const num = Number(value);
            return value == null || value === "" || !Number.isFinite(num) ? null : num;
        }

        function categorizeHR(value, counts) {
            if (value < 100) counts.brady++;
            else if (value <= 160) counts.norm++;
            else counts.tachy++;
        }

        function categorizeSPO2(value, counts) {
            if (value < 95) counts.low++;
            else counts.norm++;
        }

        function categorizeRR(value, counts) {
            if (value < 40) counts.brady++;
            else if (value <= 60) counts.eup++;
            else counts.tachy++;
        }

        function categorizeBP(sbp, dbp, counts) {
            if (sbp < 90 || dbp < 60) counts.low++;
            else if (sbp >= 90 && sbp <= 120 && dbp >= 60 && dbp <= 80) counts.norm++;
            else if (sbp >= 120 && sbp < 130 && dbp < 80) counts.elv++;
            else if ((sbp >= 130 && sbp <= 139) || (dbp >= 80 && dbp <= 89)) counts.h1++;
            else if (sbp >= 140 || dbp >= 90) counts.h2++;
        }
        function categorizeTEMP(value, counts) {
            if (value < 36.5) counts.low++;
            else if (value <= 37.5) counts.norm++;
            else counts.high++;
        }
        const categoryConfig = {
            hr: { counts: { brady: 0, norm: 0, tachy: 0, tot: 0 }, categorize: categorizeHR },
            spo2: { counts: { low: 0, norm: 0, tot: 0 }, categorize: categorizeSPO2 },
            rr: { counts: { brady: 0, eup: 0, tachy: 0, tot: 0 }, categorize: categorizeRR },
            temp: { counts: { low: 0, norm: 0, high: 0, tot: 0 }, categorize: categorizeTEMP },
            sbp: { counts: { elv: 0, h1: 0, h2: 0, low: 0, norm: 0, tot: 0 } },
            dbp: { counts: { elv: 0, h1: 0, h2: 0, low: 0, norm: 0, tot: 0 } },
        };

        const config = categoryConfig[vital.toLowerCase()];
        try {
            if (!config) return {};

            for (const record of data) {
                if (vital === "sbp" || vital === "dbp") {
                    const [sbp, dbp] = parseBloodPressure(record.bp);

                    if (sbp !== null && dbp !== null) {
                        config.counts.tot++;
                        categorizeBP(sbp, dbp, config.counts);
                    }
                } else {
                    const value = toFloat(record.value);

                    if (value !== null) {
                        config.counts.tot++;
                        config.categorize(value, config.counts);
                    }
                }
            }

            return config.counts;
        } catch (error) {
            console.error(`Error processing ${vital} categories:`, error);
            return config.counts;
        }
    }

    function calculatePlot3(data) {
        const result = [];

        // Calculate errors: value - ref_value
        for (const item of data) {
            const value = Number(item.value);
            const refValue = Number(item.ref_value);

            if (!Number.isFinite(value) || !Number.isFinite(refValue)) continue;

            result.push(value - refValue);
        }

        // Calculate quantile using linear interpolation
        function quantile(sortedValues, p) {
            if (!sortedValues.length) return null;

            const pos = (sortedValues.length - 1) * p;
            const base = Math.floor(pos);
            const rest = pos - base;

            if (base + 1 < sortedValues.length) {
                return sortedValues[base] + rest * (sortedValues[base + 1] - sortedValues[base]);
            }

            return sortedValues[base];
        }

        // Calculate five-number summary
        function compute(values) {
            if (!values.length) {
                return [null, null, null, null, null];
            }

            const sortedValues = [...values].sort((a, b) => a - b);

            const minVal = sortedValues[0];
            const maxVal = sortedValues[sortedValues.length - 1];

            const q1 = quantile(sortedValues, 0.25);
            const median = quantile(sortedValues, 0.5);
            const q3 = quantile(sortedValues, 0.75);

            return [minVal, q1, median, q3, maxVal];
        }

        return compute(result);
    }

    const PLOT3_BIN_DEFINITIONS = {
        HR: [
            ["> 160", "> 160", 160, false, null, false],
            ["100 - 160", "100 - 160", 100, true, 160, true],
            ["< 100", "< 100", null, false, 100, false],
        ],
        SPO2: [
            [">= 95", ">= 95", 95, true, null, false],
            ["< 95", "< 95", null, false, 95, false],
        ],
        RR: [
            ["> 60", "> 60", 60, false, null, false],
            ["40 - 60", "40 - 60", 40, true, 60, true],
            ["< 40", "< 40", null, false, 40, false],
        ],
        SBP: [
            [">= 140", ">= 140", 140, true, null, false],
            ["130 - 139", "130 - 139", 130, true, 139, true],
            ["120 - 129", "120 - 129", 120, true, 129, true],
            ["90 - 119", "90 - 119", 90, true, 119, true],
            ["< 90", "< 90", null, false, 90, false],
        ],
        DBP: [
            [">= 90", ">= 90", 90, true, null, false],
            ["80 - 89", "80 - 89", 80, true, 89, true],
            ["60 - 79", "60 - 79", 60, true, 79, true],
            ["< 60", "< 60", null, false, 60, false],
        ],
        TEMP: [
            ["> 37.5", "> 37.5", 37.5, false, null, false],
            ["36.5 - 37.5", "36.5 - 37.5", 36.5, true, 37.5, true],
            ["< 36.5", "< 36.5", null, false, 36.5, false],
        ],
    };

    // Get bin definitions
    function getPlot3BinDefinitions(label) {
        const labelKey = String(label).toUpperCase();
        return PLOT3_BIN_DEFINITIONS[labelKey] || [];
    }

    // Check whether value belongs to a bin
    function valueMatchesBin(value, lower, includeLower, upper, includeUpper) {
        const aboveLower = lower === null || value > lower || (includeLower && value === lower);
        const belowUpper = upper === null || value < upper || (includeUpper && value === upper);

        return aboveLower && belowUpper;
    }

    // Assign value to a bin
    function assignPlot3Bin(value, definitions) {
        for (const [, binKey, lower, includeLower, upper, includeUpper] of definitions) {
            if (valueMatchesBin(value, lower, includeLower, upper, includeUpper)) {
                return binKey;
            }
        }

        return null;
    }

    // Read values from an item
    function readPlot3Values(item) {
        try {
            const value = item.value !== null && item.value !== undefined ? Number(item.value) : null;
            const reference = item.ref_value !== null && item.ref_value !== undefined ? Number(item.ref_value) : null;

            if (!Number.isFinite(value) || !Number.isFinite(reference)) {
                return [null, null];
            }

            return [value, reference];
        } catch {
            return [null, null];
        }
    }

    // Calculate mean and sample standard deviation
    function summarizePlot3Bin(diffs) {
        const count = diffs.length;

        let meanDiff = 0;
        let sdDiff = 0;

        if (count > 0) {
            meanDiff = diffs.reduce((sum, value) => sum + value, 0) / count;

            const variance = count > 1 ? diffs.reduce((sum, value) => sum + (value - meanDiff) ** 2, 0) / (count - 1) : 0;

            sdDiff = Math.sqrt(variance);
        }

        return {
            cnt: count,
            me: String(Number(meanDiff.toFixed(2))),
            sd: String(Number(sdDiff.toFixed(2))),
        };
    }

    // Main Plot 3 function
    function calculatePlot4(data, label) {
        const definitions = getPlot3BinDefinitions(label);
        const bins = definitions.map((definition) => definition[0]);

        try {
            const groups = Object.fromEntries(bins.map((binName) => [binName, []]));

            for (const item of data) {
                const [value, reference] = readPlot3Values(item);

                if (value === null || reference === null) continue;

                const binKey = assignPlot3Bin(reference, definitions);

                if (binKey !== null && groups[binKey]) {
                    groups[binKey].push(value - reference);
                }
            }

            const stats = bins.map((binName) => summarizePlot3Bin(groups[binName] || []));

            return {
                bins,
                vals: stats,
            };
        } catch (error) {
            console.error("An exception occurred while processing plot3:", error);

            return {
                bins,
                vals: {},
            };
        }
    }

    function calculatePlot5(data, vital) {
        const binWidth = vital === "temp" ? 0.5 : 1;
        const formatBin = (index) => String(Number((index * binWidth).toFixed(10)));
        const errors = [];

        // Calculate errors: value - ref_value
        for (const item of data) {
            const val = Number(item.value);
            const refVal = Number(item.ref_value);

            if (!Number.isFinite(val) || !Number.isFinite(refVal)) continue;

            errors.push(val - refVal);
        }

        if (!errors.length) {
            return { bins: [], vals: [] };
        }

        const minErr = Math.min(...errors);
        const maxErr = Math.max(...errors);

        // All errors are almost identical
        if (Math.abs(minErr - maxErr) < 1e-9) {
            const value = Math.round(minErr / binWidth);

            return {
                bins: [formatBin(value)],
                vals: [errors.length],
            };
        }

        const start = Math.floor(minErr / binWidth);
        const end = Math.ceil(maxErr / binWidth);

        // Generate bins at the selected interval
        const bins = [];
        const counts = [];

        for (let i = start; i <= end; i++) {
            bins.push(formatBin(i));
            counts.push(0);
        }

        // Assign errors to the nearest bin
        for (const error of errors) {
            let indexValue = Math.round(error / binWidth);

            indexValue = Math.max(start, Math.min(end, indexValue));

            counts[indexValue - start]++;
        }

        return {
            bins,
            vals: counts,
        };
    }

    try {
        // Final result
        const result = {
            hr: {},
            sbp: {},
            dbp: {},
            temp: {},
            rr: {},
            spo2: {},
        };

        // Hold ts, refValues and values for each vitals. This shall be used for all plotings except Vital Distribution and Clinical Trial Progress
        const vitalData = {
            hr: [],
            sbp: [],
            dbp: [],
            temp: [],
            rr: [],
            spo2: [],
        };

        const vitalDataV2 = {
            hr: [],
            sbp: [],
            dbp: [],
            temp: [],
            rr: [],
            spo2: [],
        };

        const vitals = Object.keys(vitalData);
        const hasValidMeasurement = (measurement) => measurement !== "" && measurement != null && Number.isFinite(Number(measurement));

        for (const record of data) {
            const bloodPressure = parseBloodPressure(record.bp);
            const referenceBloodPressure = parseBloodPressure(record.ref_bp);

            for (const vital of vitals) {
                // console.log("Vital", vital);

                let value;
                let refValue;
                let timestamp = ["hr", "rr", "spo2"].includes(vital) ? Number(record.ts) : null;
                if (vital === "sbp" || vital === "dbp") {
                    const componentIndex = vital === "sbp" ? 0 : 1;
                    value = bloodPressure[componentIndex];
                    refValue = referenceBloodPressure[componentIndex];
                } else {
                    value = record[vital];
                    refValue = record[`ref_${vital}`];
                }

                const timestamp_condition = !["hr", "spo2", "rr"].includes(vital) || (vital === "rr" && timestamp !== null && timestamp >= VALID_RR_TS) || (vital === "hr" && timestamp !== null && timestamp >= VALID_HR_TS) || (vital === "spo2" && timestamp !== null && timestamp >= VALID_SPO2_TS);

                if (hasValidMeasurement(value) && hasValidMeasurement(refValue) && timestamp_condition) {
                    vitalData[vital].push({
                        ts: record.ts,
                        value,
                        ref_value: refValue,
                    });
                }
                if (hasValidMeasurement(value)) {
                    vitalDataV2[vital].push({
                        ts: record.ts,
                        value,
                    });
                }
            }
        }

        for (const vital in result) {
            const records = vitalData[vital];
            const recordV2s = vitalDataV2[vital];

            // Clinical Trial Progress
            result[vital].weekDist = countWeekDist(recordV2s);
            const [table, plot2] = calculateTableValAndPlot2(records, vital);

            // Clinical Trials Accuracy
            result[vital].table = table;

            // Bland-Altman Plot
            result[vital].plot2 = plot2;

            // Vital Distribution
            result[vital]["plot1"] = calculatePlot1(recordV2s, vital);

            // Box and Whisker Plot
            result[vital]["plot3"] = calculatePlot3(records);

            // Error Distribution
            result[vital]["plot4"] = calculatePlot4(records, vital);
            // Error Histogram
            result[vital]["plot5"] = calculatePlot5(records, vital);

            // Correlation Plot
            result[vital]["plot6"] = calculatePlot6(records);
        }

        return result;
    } catch (error) {
        console.error("Error processing vitals accuracy section:", error);
        return null;
    }
}
