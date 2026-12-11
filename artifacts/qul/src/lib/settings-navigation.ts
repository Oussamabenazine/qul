const SETTINGS_RETURN_PATH_KEY = "qul-settings-return-path";

export function rememberSettingsReturnPath(path: string): void {
  const currentPath = path.includes("?") || path.includes("#")
    ? path
    : `${path}${window.location.search}${window.location.hash}`;
  const pathname = currentPath.split("?")[0]?.split("#")[0] ?? "";
  if (!currentPath.startsWith("/") || currentPath.startsWith("//") || pathname === "/settings") return;

  try {
    window.sessionStorage.setItem(SETTINGS_RETURN_PATH_KEY, currentPath);
  } catch {
    // Settings still has a safe Home fallback when session storage is unavailable.
  }
}

export function consumeSettingsReturnPath(): string {
  try {
    const path = window.sessionStorage.getItem(SETTINGS_RETURN_PATH_KEY);
    window.sessionStorage.removeItem(SETTINGS_RETURN_PATH_KEY);

    const pathname = path?.split("?")[0]?.split("#")[0] ?? "";
    if (path && path.startsWith("/") && !path.startsWith("//") && pathname !== "/settings") {
      return path;
    }
  } catch {
    // Fall through to the default destination.
  }

  return "/";
}
