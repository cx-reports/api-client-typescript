# TypeScript API Client for CxReports

![NPM Version](https://img.shields.io/npm/v/%40cx-reports%2Fapi-client)

This library allows you to connect to the CxReports API from your applications.

## Installation

```bash
npm install @cx-reports/api-client
```

## Example Usage

```ts
import { CxReportsClient } from "@cx-reports/api-client";

const client = new CxReportsClient({
  baseUrl: "[cx-reports-server-url]",
  authToken: "[your-personal-access-token]",
  defaultWorkspaceId: "[id or code of the workspace]",
  defaultTimezone: "UTC"
});

// export a report to PDF; the result is a fetch Response
let response = await client.downloadPDF({ reportId: 123, params: {} });
let pdf = await response.arrayBuffer();

// fetch all reports of type invoice
let reports = await client.getReports({ query: { type: "invoice" } });

// get all available report types
let types = await client.getReportTypes();

// get all available workspaces
let workspaces = await client.getWorkspaces();

// create a web token to authenticate iframe preview
let { nonce } = await client.createNonceAuthToken();

// get a preview URL of a report or report type
let url = client.getReportPreviewURL({
  reportTypeCode: "invoice",
  params: {},
  data: {},
  tempDataId: 1,
  nonce,
});
```

### Password-protected and accessible documents

```ts
let response = await client.downloadPDFWithData({
  reportId: 123,
  body: {
    params: {},
    password: "[password]",
    allowPrinting: false,
    allowCopying: false,
    accessible: true,
  },
});
```

`password` also works for docx, xlsx and pptx. `accessible` is also available on `downloadPDF`, `getReportPdfDownloadURL` and `startAsyncExport`.

### Jobs

```ts
import { JobRunEntryStatus } from "@cx-reports/api-client";

// repeating the same idempotencyKey returns the existing run instead of starting a new one
let { jobRunId } = await client.startNewJobRun({
  jobCode: "monthly-invoices",
  body: { params: {}, idempotencyKey: "invoices-2026-12" },
});

// finished stays false while entries are waiting for review, unless the run was cancelled
let { finished, status } = await client.getJobRunStatus({
  jobCode: "monthly-invoices",
  jobRunId,
});

// list failed entries; returns 100 entries unless limit (1-1000) is set
let failed = await client.getJobRunEntries({
  jobCode: "monthly-invoices",
  jobRunId,
  query: { status: [JobRunEntryStatus.Failed], offset: 0, limit: 100 },
});

// deliver selected entries, or the whole run without entryIds; requires CxReports 1.30.0 or later
let result = await client.deliverJobRunEntries({
  jobCode: "monthly-invoices",
  jobRunId,
  entryIds: failed.entries.map((e) => e.id),
});

// cancel a run
await client.cancelJobRun({ jobCode: "monthly-invoices", jobRunId });
```

### Errors

Failed requests throw a `CxReportsError` with the server's message and the HTTP `status`.

```ts
import { CxReportsError } from "@cx-reports/api-client";

try {
  await client.getReports();
} catch (error) {
  if (error instanceof CxReportsError) console.error(error.status, error.message);
}
```

The current timezone of your server can be obtained using `new Intl.DateTimeFormat().resolvedOptions().timeZone`.

## Examples

The `examples` folder provides the usage examples.

To set up your environment variables:

1. Rename the `.env.sample` file to `.env`.
2. Open the `.env` file in your text editor.
3. Replace the placeholder values with your actual values.

## License

[MIT License](./LICENSE.md)
