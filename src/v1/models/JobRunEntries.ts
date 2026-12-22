import { JobRunEntryDeliveryStatus } from "./JobRunEntryDeliveryStatus.js";
import { JobRunEntryFailure } from "./JobRunEntryFailure.js";
import { JobRunEntryStatus } from "./JobRunEntryStatus.js";

export interface JobRunEntries {
  /** Number of entries that match the filter, across all pages. */
  total: number;
  entries: JobRunEntry[];
}

export interface JobRunEntry {
  id: number;
  name?: string;
  status: JobRunEntryStatus;
  /** Set only when the status is failed. */
  failure?: JobRunEntryFailure;
  deliveries: JobRunEntryDelivery[];
}

export interface JobRunEntryDelivery {
  /** email, google-drive, sharepoint, folder, s3 or sftp. */
  type: string;
  status: JobRunEntryDeliveryStatus;
  message?: string;
}
