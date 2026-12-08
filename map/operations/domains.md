<!-- Generated file — do not edit; regenerated with the SDK. -->

# Domains — operations

Accessor: `client.domains` · Source: `src/resources/domains.ts` · 2 operations · Request and error types: namespace `Domains`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listDomains2

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDomains2(request?: Domains.ListDomains2Request, options?: RequestOptions): ApiPromise<ProfileListDomainsResponse, Domains.ListDomains2Error>`
- **Wire**: `GET /domains`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ProfileListDomainsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Domains.ListDomains2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domains.ListDomains2Request` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `nextToken` | `query` | `next-token` | `string` | no |
| `maxResults` | `query` | `max-results` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ProfileListDomainsResponse` | `profileListDomainsResponseSchema` | `src/models/profile-list-domains-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listDomainsAmazonConnectServiceDomainsApi

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDomainsAmazonConnectServiceDomainsApi(request: Domains.ListDomainsAmazonConnectServiceDomainsApiRequest, options?: RequestOptions): ApiPromise<undefined, Domains.ListDomainsAmazonConnectServiceDomainsApiError>`
- **Wire**: `POST /#ListDomains`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Domains.ListDomainsAmazonConnectServiceDomainsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domains.ListDomainsAmazonConnectServiceDomainsApiRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListDomains` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListDomains` | `xAmzTargetListDomainsSchema` | `src/models/xamz-target-list-domains.ts` |

