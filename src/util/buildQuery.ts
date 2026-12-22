export function buildQueryString(params: Record<string, any>): string {
  return Object.keys(params)
    .filter((k) => params[k] != null)
    .flatMap((k) =>
      [params[k]]
        .flat()
        .map((v) => encodeURIComponent(k) + "=" + encodeURIComponent(v)),
    )
    .join("&");
}
