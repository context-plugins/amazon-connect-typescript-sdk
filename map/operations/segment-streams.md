<!-- Generated file — do not edit; regenerated with the SDK. -->

# SegmentStreams — operations

Accessor: `client.segmentStreams` · Source: `src/resources/segment-streams.ts` · 3 operations · Request and error types: namespace `SegmentStreams`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateStreamForSegments

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `associateStreamForSegments(request: SegmentStreams.AssociateStreamForSegmentsRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, SegmentStreams.AssociateStreamForSegmentsError>`
- **Wire**: `POST /domains/{DomainName}/segment-streams`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `SegmentStreams.AssociateStreamForSegmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SegmentStreams.AssociateStreamForSegmentsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `DomainsSegmentStreamsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsSegmentStreamsRequest` | `domainsSegmentStreamsRequestSchema` | `src/models/domains-segment-streams-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### disassociateStreamForSegments

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `disassociateStreamForSegments(request: SegmentStreams.DisassociateStreamForSegmentsRequest, options?: RequestOptions): ApiPromise<DisassociateStreamForSegmentsResponse, SegmentStreams.DisassociateStreamForSegmentsError>`
- **Wire**: `DELETE /domains/{DomainName}/segment-streams`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DisassociateStreamForSegmentsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `SegmentStreams.DisassociateStreamForSegmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SegmentStreams.DisassociateStreamForSegmentsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DisassociateStreamForSegmentsResponse` | `disassociateStreamForSegmentsResponseSchema` | `src/models/disassociate-stream-for-segments-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getStreamForSegments

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getStreamForSegments(request: SegmentStreams.GetStreamForSegmentsRequest, options?: RequestOptions): ApiPromise<GetStreamForSegmentsResponse, SegmentStreams.GetStreamForSegmentsError>`
- **Wire**: `GET /domains/{DomainName}/segment-streams`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetStreamForSegmentsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `SegmentStreams.GetStreamForSegmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SegmentStreams.GetStreamForSegmentsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetStreamForSegmentsResponse` | `getStreamForSegmentsResponseSchema` | `src/models/get-stream-for-segments-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

