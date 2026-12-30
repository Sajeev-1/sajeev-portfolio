export const THEME_STORAGE_KEY = "theme";

/**
 * Runs in <head> before first paint so the right theme is applied with no flash.
 * Saved choice wins; otherwise follow the OS, defaulting to dark.
 */
export const themeInitScript = `(function(){try{var s=localStorage.getItem("${THEME_STORAGE_KEY}");var d=s?s==="dark":!window.matchMedia("(prefers-color-scheme: light)").matches;var r=document.documentElement;r.classList.toggle("dark",d);r.style.colorScheme=d?"dark":"light"}catch(e){}})()`;
