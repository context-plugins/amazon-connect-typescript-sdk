<!-- Generated file — do not edit; regenerated with the SDK. -->

# FraudsterApi — operations

Accessor: `client.fraudsterApi` · Source: `src/resources/fraudster-api.ts` · 5 operations · Request and error types: namespace `FraudsterApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateFraudster

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `associateFraudster(request: FraudsterApi.AssociateFraudsterRequestParams, options?: RequestOptions): ApiPromise<undefined, FraudsterApi.AssociateFraudsterError>`
- **Wire**: `POST /#AssociateFraudster`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `FraudsterApi.AssociateFraudsterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FraudsterApi.AssociateFraudsterRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonConnectServiceFraudsterApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonConnectServiceFraudsterApi` | `xAmzTargetAmazonConnectServiceFraudsterApiSchema` | `src/models/xamz-target-amazon-connect-service-fraudster-api.ts` |

### deleteFraudster

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteFraudster(request: FraudsterApi.DeleteFraudsterRequestParams, options?: RequestOptions): ApiPromise<undefined, FraudsterApi.DeleteFraudsterError>`
- **Wire**: `POST /#DeleteFraudster`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `FraudsterApi.DeleteFraudsterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FraudsterApi.DeleteFraudsterRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteFraudster` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteFraudster` | `xAmzTargetDeleteFraudsterSchema` | `src/models/xamz-target-delete-fraudster.ts` |

### describeFraudster

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeFraudster(request: FraudsterApi.DescribeFraudsterRequestParams, options?: RequestOptions): ApiPromise<undefined, FraudsterApi.DescribeFraudsterError>`
- **Wire**: `POST /#DescribeFraudster`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `FraudsterApi.DescribeFraudsterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FraudsterApi.DescribeFraudsterRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeFraudster` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeFraudster` | `xAmzTargetDescribeFraudsterSchema` | `src/models/xamz-target-describe-fraudster.ts` |

### disassociateFraudster

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `disassociateFraudster(request: FraudsterApi.DisassociateFraudsterRequestParams, options?: RequestOptions): ApiPromise<undefined, FraudsterApi.DisassociateFraudsterError>`
- **Wire**: `POST /#DisassociateFraudster`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `FraudsterApi.DisassociateFraudsterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FraudsterApi.DisassociateFraudsterRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisassociateFraudster` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisassociateFraudster` | `xAmzTargetDisassociateFraudsterSchema` | `src/models/xamz-target-disassociate-fraudster.ts` |

### listFraudsters

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listFraudsters(request: FraudsterApi.ListFraudstersRequestParams, options?: RequestOptions): ApiPromise<undefined, FraudsterApi.ListFraudstersError>`
- **Wire**: `POST /#ListFraudsters`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `FraudsterApi.ListFraudstersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FraudsterApi.ListFraudstersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListFraudsters` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListFraudsters` | `xAmzTargetListFraudstersSchema` | `src/models/xamz-target-list-fraudsters.ts` |

