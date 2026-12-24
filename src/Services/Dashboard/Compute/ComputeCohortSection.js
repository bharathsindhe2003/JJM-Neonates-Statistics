export default function processCohort(data) {
    function normalizeGender(gender) {
        const value = String(gender).trim().toLowerCase();

        if (value === "f" || value === "female") return "f";
        if (value === "m" || value === "male") return "m";

        return null;
    }

    function updateCohortCounts(result, genderKey, age) {
        let ageGroup;

        if (age < 28) {
            ageGroup = "< 28 weeks";
        } else if (age <= 31) {
            ageGroup = "28 to 31 weeks";
        } else if (age <= 33) {
            ageGroup = "32 to 33 weeks";
        } else if (age <= 36) {
            ageGroup = "34 to 36 weeks";
        } else if (age <= 38) {
            ageGroup = "37 to 38 weeks";
        } else if (age <= 40) {
            ageGroup = "39 to 40 weeks";
        } else {
            ageGroup = ">= 41 weeks";
        }

        result[`${genderKey}_count`]++;
        result.age_dist[ageGroup][genderKey]++;
    }

    const result = {
        age_dist: {
            "< 28 weeks": { m: 0, f: 0 },
            "28 to 31 weeks": { m: 0, f: 0 },
            "32 to 33 weeks": { m: 0, f: 0 },
            "34 to 36 weeks": { m: 0, f: 0 },
            "37 to 38 weeks": { m: 0, f: 0 },
            "39 to 40 weeks": { m: 0, f: 0 },
            ">= 41 weeks": { m: 0, f: 0 },
        },
        f_count: 0,
        m_count: 0,
    };

    const seenUUIDs = new Set();

    try {
        if (!Array.isArray(data)) return result;

        for (const record of data) {
            const uuid = record?.uid;
            const age = record?.age;
            const gender = record?.gender;
            const genderKey = normalizeGender(gender);

            // Skip records with missing age or gender
            if (age === null || age === undefined || !genderKey) {
                continue;
            }

            // Convert age to weeks
            const ageWeeks = Number(age);

            if (!Number.isFinite(ageWeeks)) continue;

            // Skip duplicate UUIDs after validating usable records
            if (uuid !== null && uuid !== undefined) {
                if (seenUUIDs.has(uuid)) continue;
                seenUUIDs.add(uuid);
            }

            updateCohortCounts(result, genderKey, ageWeeks);
        }

        return result;
    } catch (error) {
        console.error("An exception occurred while processing cohort data:", error);
        return result;
    }
}
