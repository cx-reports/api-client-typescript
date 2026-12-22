export interface JobRunEntriesStatus {
  queued: number;
  review: number;
  completed: number;
  errors: number;
  /** Not returned by older servers. */
  cancelled?: number;
  /** Not returned by older servers. */
  expired?: number;
}
