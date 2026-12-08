<!-- Generated file — do not edit; regenerated with the SDK. -->

# FraudsterRegistrationJobApi — operations

Accessor: `client.fraudsterRegistrationJobApi` · Source: `src/resources/fraudster-registration-job-api.ts` · 3 operations · Request and error types: namespace `FraudsterRegistrationJobApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeFraudsterRegistrationJob

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeFraudsterRegistrationJob(request: FraudsterRegistrationJobApi.DescribeFraudsterRegistrationJobRequestParams, options?: RequestOptions): ApiPromise<undefined, FraudsterRegistrationJobApi.DescribeFraudsterRegistrationJobError>`
- **Wire**: `POST /#DescribeFraudsterRegistrationJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `FraudsterRegistrationJobApi.DescribeFraudsterRegistrationJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FraudsterRegistrationJobApi.DescribeFraudsterRegistrationJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonConnectServiceFraudsterRegistrationJobApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonConnectServiceFraudsterRegistrationJobApi` | `xAmzTargetAmazonConnectServiceFraudsterRegistrationJobApiSchema` | `src/models/xamz-target-amazon-connect-service-fraudster-registration-job-api.ts` |

### listFraudsterRegistrationJobs

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listFraudsterRegistrationJobs(request: FraudsterRegistrationJobApi.ListFraudsterRegistrationJobsRequestParams, options?: RequestOptions): ApiPromise<undefined, FraudsterRegistrationJobApi.ListFraudsterRegistrationJobsError>`
- **Wire**: `POST /#ListFraudsterRegistrationJobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `FraudsterRegistrationJobApi.ListFraudsterRegistrationJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FraudsterRegistrationJobApi.ListFraudsterRegistrationJobsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListFraudsterRegistrationJobs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListFraudsterRegistrationJobs` | `xAmzTargetListFraudsterRegistrationJobsSchema` | `src/models/xamz-target-list-fraudster-registration-jobs.ts` |

### startFraudsterRegistrationJob

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startFraudsterRegistrationJob(request: FraudsterRegistrationJobApi.StartFraudsterRegistrationJobRequestParams, options?: RequestOptions): ApiPromise<undefined, FraudsterRegistrationJobApi.StartFraudsterRegistrationJobError>`
- **Wire**: `POST /#StartFraudsterRegistrationJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `FraudsterRegistrationJobApi.StartFraudsterRegistrationJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FraudsterRegistrationJobApi.StartFraudsterRegistrationJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartFraudsterRegistrationJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartFraudsterRegistrationJob` | `xAmzTargetStartFraudsterRegistrationJobSchema` | `src/models/xamz-target-start-fraudster-registration-job.ts` |

