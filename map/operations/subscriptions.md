<!-- Generated file — do not edit; regenerated with the SDK. -->

# Subscriptions — operations

Accessor: `client.subscriptions` · Source: `src/resources/subscriptions.ts` · 3 operations · Request and error types: namespace `Subscriptions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteSegmentSubscription

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteSegmentSubscription(request: Subscriptions.DeleteSegmentSubscriptionRequest, options?: RequestOptions): ApiPromise<DeleteSegmentSubscriptionResponse, Subscriptions.DeleteSegmentSubscriptionError>`
- **Wire**: `DELETE /domains/{DomainName}/segment-definitions/{SegmentDefinitionName}/subscriptions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteSegmentSubscriptionResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Subscriptions.DeleteSegmentSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subscriptions.DeleteSegmentSubscriptionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `segmentDefinitionName` | `path` | `SegmentDefinitionName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteSegmentSubscriptionResponse` | `deleteSegmentSubscriptionResponseSchema` | `src/models/delete-segment-subscription-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getSegmentSubscription

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getSegmentSubscription(request: Subscriptions.GetSegmentSubscriptionRequest, options?: RequestOptions): ApiPromise<GetSegmentSubscriptionResponse, Subscriptions.GetSegmentSubscriptionError>`
- **Wire**: `GET /domains/{DomainName}/segment-definitions/{SegmentDefinitionName}/subscriptions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSegmentSubscriptionResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Subscriptions.GetSegmentSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subscriptions.GetSegmentSubscriptionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `segmentDefinitionName` | `path` | `SegmentDefinitionName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSegmentSubscriptionResponse` | `getSegmentSubscriptionResponseSchema` | `src/models/get-segment-subscription-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### putSegmentSubscription

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putSegmentSubscription(request: Subscriptions.PutSegmentSubscriptionRequest, options?: RequestOptions): ApiPromise<PutSegmentSubscriptionResponse, Subscriptions.PutSegmentSubscriptionError>`
- **Wire**: `PUT /domains/{DomainName}/segment-definitions/{SegmentDefinitionName}/subscriptions`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutSegmentSubscriptionResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Subscriptions.PutSegmentSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Subscriptions.PutSegmentSubscriptionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `segmentDefinitionName` | `path` | `SegmentDefinitionName` | `string` | yes |
| `body` | `body` | — | `DomainsSegmentDefinitionsSubscriptionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsSegmentDefinitionsSubscriptionsRequest` | `domainsSegmentDefinitionsSubscriptionsRequestSchema` | `src/models/domains-segment-definitions-subscriptions-request.ts` |
| `PutSegmentSubscriptionResponse` | `putSegmentSubscriptionResponseSchema` | `src/models/put-segment-subscription-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

