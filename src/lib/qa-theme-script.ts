/** Shared by the server layout (no-flash script) and the client theme hook. */
export const QA_THEME_KEY = "devqna-qa-theme";
export type QaTheme = "light" | "dark";

/** Inlined in the dashboard layout so a dark choice applies before first paint (no flash). */
export const QA_THEME_SCRIPT = `try{var t=localStorage.getItem(${JSON.stringify(QA_THEME_KEY)});if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("qa-dark")}catch(e){}`;
