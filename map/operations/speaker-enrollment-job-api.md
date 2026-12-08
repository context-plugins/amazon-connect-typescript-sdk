<!-- Generated file — do not edit; regenerated with the SDK. -->

# SpeakerEnrollmentJobApi — operations

Accessor: `client.speakerEnrollmentJobApi` · Source: `src/resources/speaker-enrollment-job-api.ts` · 3 operations · Request and error types: namespace `SpeakerEnrollmentJobApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeSpeakerEnrollmentJob

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeSpeakerEnrollmentJob(request: SpeakerEnrollmentJobApi.DescribeSpeakerEnrollmentJobRequestParams, options?: RequestOptions): ApiPromise<undefined, SpeakerEnrollmentJobApi.DescribeSpeakerEnrollmentJobError>`
- **Wire**: `POST /#DescribeSpeakerEnrollmentJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `SpeakerEnrollmentJobApi.DescribeSpeakerEnrollmentJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SpeakerEnrollmentJobApi.DescribeSpeakerEnrollmentJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonConnectServiceSpeakerEnrollmentJobApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonConnectServiceSpeakerEnrollmentJobApi` | `xAmzTargetAmazonConnectServiceSpeakerEnrollmentJobApiSchema` | `src/models/xamz-target-amazon-connect-service-speaker-enrollment-job-api.ts` |

### listSpeakerEnrollmentJobs

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listSpeakerEnrollmentJobs(request: SpeakerEnrollmentJobApi.ListSpeakerEnrollmentJobsRequestParams, options?: RequestOptions): ApiPromise<undefined, SpeakerEnrollmentJobApi.ListSpeakerEnrollmentJobsError>`
- **Wire**: `POST /#ListSpeakerEnrollmentJobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `SpeakerEnrollmentJobApi.ListSpeakerEnrollmentJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SpeakerEnrollmentJobApi.ListSpeakerEnrollmentJobsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListSpeakerEnrollmentJobs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListSpeakerEnrollmentJobs` | `xAmzTargetListSpeakerEnrollmentJobsSchema` | `src/models/xamz-target-list-speaker-enrollment-jobs.ts` |

### startSpeakerEnrollmentJob

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startSpeakerEnrollmentJob(request: SpeakerEnrollmentJobApi.StartSpeakerEnrollmentJobRequestParams, options?: RequestOptions): ApiPromise<undefined, SpeakerEnrollmentJobApi.StartSpeakerEnrollmentJobError>`
- **Wire**: `POST /#StartSpeakerEnrollmentJob`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `SpeakerEnrollmentJobApi.StartSpeakerEnrollmentJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SpeakerEnrollmentJobApi.StartSpeakerEnrollmentJobRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartSpeakerEnrollmentJob` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartSpeakerEnrollmentJob` | `xAmzTargetStartSpeakerEnrollmentJobSchema` | `src/models/xamz-target-start-speaker-enrollment-job.ts` |

