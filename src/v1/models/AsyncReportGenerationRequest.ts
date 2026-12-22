import { DocumentFileFormat } from "./DocumentFileFormat.js";

export interface AsyncReportGenerationRequest {
  params?: Record<string, any>;
  data?: Record<string, any>;
  lang?: string;
  timezone?: string;
  format?: DocumentFileFormat;
  includeAttachments?: boolean;
  /** Page ids as returned by getReportPages, not page numbers. */
  excludePages?: number[];
  tempDataId?: number;
  theme?: string;
  template?: string;
  /** Produces an accessible PDF (PDF/UA-1). */
  accessible?: boolean;
}
