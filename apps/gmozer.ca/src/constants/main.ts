export const DEV_START_DATE = new Date("2018-12-10");
export const TECHNOLOGIES_MASTERED = 10;
export const RESUME_LINKS = {
	en: "/resume/Grzegorz_Mozer_Resume_CA.pdf",
	pl: "/resume/Grzegorz_Mozer_Resume_PL.pdf",
};

/**
 * Fallback order for projects. The showcase sorts by each project's editable
 * `date` field (newest first); projects with a missing/invalid date keep this
 * relative order and appear last.
 */
export const PROJECT_KEYS = [
	"project1",
	"project2",
	"project3",
	"project4",
	"project5",
	"project6",
	"project7",
	"project8",
	"project9",
	"project10",
	"project11",
] as const;
