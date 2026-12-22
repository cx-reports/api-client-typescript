export interface JobRunDeliverResult {
  /** Entries the call looked at. */
  entries: number;
  /** Entries with at least one delivery queued by this call. */
  queued: number;
  deliveriesQueued: number;
  inProgress: number;
  /** Entries with nothing left to send. */
  delivered: number;
  skipped: JobRunDeliverSkipped;
  /** Set when nothing was queued. */
  message?: string;
}

export interface JobRunDeliverSkipped {
  generationFailed: number;
  generating: number;
  documentsRemoved: number;
  cancelled: number;
}
