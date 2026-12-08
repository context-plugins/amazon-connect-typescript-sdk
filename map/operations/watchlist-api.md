<!-- Generated file — do not edit; regenerated with the SDK. -->

# WatchlistApi — operations

Accessor: `client.watchlistApi` · Source: `src/resources/watchlist-api.ts` · 5 operations · Request and error types: namespace `WatchlistApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createWatchlist

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createWatchlist(request: WatchlistApi.CreateWatchlistRequestParams, options?: RequestOptions): ApiPromise<undefined, WatchlistApi.CreateWatchlistError>`
- **Wire**: `POST /#CreateWatchlist`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `WatchlistApi.CreateWatchlistError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WatchlistApi.CreateWatchlistRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonConnectServiceWatchlistApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonConnectServiceWatchlistApi` | `xAmzTargetAmazonConnectServiceWatchlistApiSchema` | `src/models/xamz-target-amazon-connect-service-watchlist-api.ts` |

### deleteWatchlist

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteWatchlist(request: WatchlistApi.DeleteWatchlistRequestParams, options?: RequestOptions): ApiPromise<undefined, WatchlistApi.DeleteWatchlistError>`
- **Wire**: `POST /#DeleteWatchlist`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `WatchlistApi.DeleteWatchlistError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WatchlistApi.DeleteWatchlistRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteWatchlist` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteWatchlist` | `xAmzTargetDeleteWatchlistSchema` | `src/models/xamz-target-delete-watchlist.ts` |

### describeWatchlist

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeWatchlist(request: WatchlistApi.DescribeWatchlistRequestParams, options?: RequestOptions): ApiPromise<undefined, WatchlistApi.DescribeWatchlistError>`
- **Wire**: `POST /#DescribeWatchlist`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `WatchlistApi.DescribeWatchlistError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WatchlistApi.DescribeWatchlistRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeWatchlist` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeWatchlist` | `xAmzTargetDescribeWatchlistSchema` | `src/models/xamz-target-describe-watchlist.ts` |

### listWatchlists

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listWatchlists(request: WatchlistApi.ListWatchlistsRequestParams, options?: RequestOptions): ApiPromise<undefined, WatchlistApi.ListWatchlistsError>`
- **Wire**: `POST /#ListWatchlists`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `WatchlistApi.ListWatchlistsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WatchlistApi.ListWatchlistsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListWatchlists` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListWatchlists` | `xAmzTargetListWatchlistsSchema` | `src/models/xamz-target-list-watchlists.ts` |

### updateWatchlist

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateWatchlist(request: WatchlistApi.UpdateWatchlistRequestParams, options?: RequestOptions): ApiPromise<undefined, WatchlistApi.UpdateWatchlistError>`
- **Wire**: `POST /#UpdateWatchlist`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `WatchlistApi.UpdateWatchlistError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `WatchlistApi.UpdateWatchlistRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateWatchlist` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateWatchlist` | `xAmzTargetUpdateWatchlistSchema` | `src/models/xamz-target-update-watchlist.ts` |

