import { person } from "@/content/site";

export const THEME_KEY = "theme";

/** Inline, render-blocking script so the right theme paints first (no flash). */
export const themeScript = `(function(){try{var d=${JSON.stringify(person.defaultTheme)};var s=localStorage.getItem("${THEME_KEY}");var t=s||(d==="system"?(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):d);document.documentElement.dataset.theme=t;}catch(e){}})();`;
