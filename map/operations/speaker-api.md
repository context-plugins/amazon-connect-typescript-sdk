<!-- Generated file — do not edit; regenerated with the SDK. -->

# SpeakerApi — operations

Accessor: `client.speakerApi` · Source: `src/resources/speaker-api.ts` · 3 operations · Request and error types: namespace `SpeakerApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteSpeaker

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteSpeaker(request: SpeakerApi.DeleteSpeakerRequestParams, options?: RequestOptions): ApiPromise<undefined, SpeakerApi.DeleteSpeakerError>`
- **Wire**: `POST /#DeleteSpeaker`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `SpeakerApi.DeleteSpeakerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SpeakerApi.DeleteSpeakerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonConnectServiceSpeakerApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonConnectServiceSpeakerApi` | `xAmzTargetAmazonConnectServiceSpeakerApiSchema` | `src/models/xamz-target-amazon-connect-service-speaker-api.ts` |

### describeSpeaker

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeSpeaker(request: SpeakerApi.DescribeSpeakerRequestParams, options?: RequestOptions): ApiPromise<undefined, SpeakerApi.DescribeSpeakerError>`
- **Wire**: `POST /#DescribeSpeaker`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `SpeakerApi.DescribeSpeakerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SpeakerApi.DescribeSpeakerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeSpeaker` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeSpeaker` | `xAmzTargetDescribeSpeakerSchema` | `src/models/xamz-target-describe-speaker.ts` |

### listSpeakers

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listSpeakers(request: SpeakerApi.ListSpeakersRequestParams, options?: RequestOptions): ApiPromise<undefined, SpeakerApi.ListSpeakersError>`
- **Wire**: `POST /#ListSpeakers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `SpeakerApi.ListSpeakersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SpeakerApi.ListSpeakersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListSpeakers` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListSpeakers` | `xAmzTargetListSpeakersSchema` | `src/models/xamz-target-list-speakers.ts` |

