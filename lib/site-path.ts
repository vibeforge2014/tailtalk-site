const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

export function sitePath(pathname: string) {
  return pathname === "/" ? `${basePath}/` : `${basePath}${pathname}`;
}
