/**
 * The page frame the Header, Footer and pages share. Every page uses the single `.col` column
 * except case studies (/work/<slug>/), which use a wider two-column frame. Header and Footer both
 * read this, so a page's header, content and footer can't drift apart.
 */
export const isWideRoute = (path: string | null) => /^\/work\/[^/]+/.test(path ?? "");

export const frameClass = (path: string | null) => (isWideRoute(path) ? "mx-auto max-w-[1180px] px-6" : "col");
