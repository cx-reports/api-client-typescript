import { JobRunEntriesStatus } from "./JobRunEntriesStatus.js";

export interface JobRunStatus {
  /** Stays false while entries are waiting for review, unless the run was cancelled. */
  finished: boolean;
  /** Not returned by older servers. */
  cancelled?: boolean;
  entries: number;
  status: JobRunEntriesStatus;
}
