export class CxReportsError extends Error {
  /** HTTP status of the response; undefined when the error did not come from the server. */
  readonly status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.status = status;
  }
}

export class MissingWorkspaceIdError extends CxReportsError {
  constructor() {
    super("Missing workspaceId. Default workspaceId is not set.");
  }
}
