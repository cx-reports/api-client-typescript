import { DocumentFileFormat } from "./DocumentFileFormat.js";

export interface ReportExportRequest {
  params?: Record<string, any>;
  data?: Record<string, any>;
  lang?: string;
  timezone?: string;
  format?: DocumentFileFormat;
  includeAttachments?: boolean;
  theme?: string;
  template?: string;
  /** Password required to open the document (pdf, docx, xlsx and pptx). */
  password?: string;
  /** PDF only. Defaults to true. */
  allowPrinting?: boolean;
  /** PDF only. Defaults to true. */
  allowCopying?: boolean;
  /** Produces an accessible PDF (PDF/UA-1). */
  accessible?: boolean;
}
