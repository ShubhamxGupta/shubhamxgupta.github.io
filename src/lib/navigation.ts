/** The nav entry to highlight: the section in view on the home page, otherwise the top-level page. */
export function getActiveHref(pathname: string, section: string) {
    if (pathname !== "/") return `/${pathname.split("/")[1]}`;
    return section === "home" ? "/" : `/#${section}`;
}
