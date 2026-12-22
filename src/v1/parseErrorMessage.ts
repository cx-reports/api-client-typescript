import { ErrorData } from "./models/ErrorData.js";

/** Returns undefined when the body has no message to show, such as an empty body or an HTML page. */
export function parseErrorMessage(body: string): string | undefined {
  if (body.trimStart().startsWith("<")) return undefined;

  let data: ErrorData | string | null;
  try {
    data = JSON.parse(body);
  } catch {
    return body;
  }
  if (typeof data === "string") return data;
  if (data?.error) return data.error;
  // ASP.NET problem details: `errors` says which fields are wrong, `title` is generic
  if (data?.errors) return Object.values(data.errors).flat().join(" ");
  return data?.detail ?? data?.title;
}
