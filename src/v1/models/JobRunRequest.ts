export interface JobRunRequest {
  params?: Record<string, any>;
  data?: Record<string, any>;
  /**
   * Makes the request safe to retry, up to 255 characters. Repeating the key of an existing run
   * of the same job returns that run's id and starts nothing.
   */
  idempotencyKey?: string;
}
