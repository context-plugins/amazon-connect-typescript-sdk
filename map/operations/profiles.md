<!-- Generated file — do not edit; regenerated with the SDK. -->

# Profiles — operations

Accessor: `client.profiles` · Source: `src/resources/profiles.ts` · 13 operations · Request and error types: namespace `Profiles`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addProfileKey

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `addProfileKey(request: Profiles.AddProfileKeyRequest, options?: RequestOptions): ApiPromise<AddProfileKeyResponse, Profiles.AddProfileKeyError>`
- **Wire**: `POST /domains/{DomainName}/profiles/keys`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AddProfileKeyResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Profiles.AddProfileKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.AddProfileKeyRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `DomainsProfilesKeysRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsProfilesKeysRequest` | `domainsProfilesKeysRequestSchema` | `src/models/domains-profiles-keys-request.ts` |
| `AddProfileKeyResponse` | `addProfileKeyResponseSchema` | `src/models/add-profile-key-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### batchPutProfileObject

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchPutProfileObject(request: Profiles.BatchPutProfileObjectRequest, options?: RequestOptions): ApiPromise<BatchPutProfileObjectResponse, Profiles.BatchPutProfileObjectError>`
- **Wire**: `PUT /domains/{DomainName}/profiles/objects/batch-put-profile-object`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchPutProfileObjectResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Profiles.BatchPutProfileObjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.BatchPutProfileObjectRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `DomainsProfilesObjectsBatchPutProfileObjectRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsProfilesObjectsBatchPutProfileObjectRequest` | `domainsProfilesObjectsBatchPutProfileObjectRequestSchema` | `src/models/domains-profiles-objects-batch-put-profile-object-request.ts` |
| `BatchPutProfileObjectResponse` | `batchPutProfileObjectResponseSchema` | `src/models/batch-put-profile-object-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### createProfile

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createProfile(request: Profiles.CreateProfileRequest, options?: RequestOptions): ApiPromise<CreateProfileResponse, Profiles.CreateProfileError>`
- **Wire**: `POST /domains/{DomainName}/profiles`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateProfileResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Profiles.CreateProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.CreateProfileRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `DomainsProfilesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsProfilesRequest` | `domainsProfilesRequestSchema` | `src/models/domains-profiles-request.ts` |
| `CreateProfileResponse` | `createProfileResponseSchema` | `src/models/create-profile-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteProfile

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteProfile(request: Profiles.DeleteProfileRequest, options?: RequestOptions): ApiPromise<DeleteProfileResponse, Profiles.DeleteProfileError>`
- **Wire**: `POST /domains/{DomainName}/profiles/delete`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteProfileResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Profiles.DeleteProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.DeleteProfileRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `CreateProfileResponse` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateProfileResponse` | `createProfileResponseSchema` | `src/models/create-profile-response.ts` |
| `DeleteProfileResponse` | `deleteProfileResponseSchema` | `src/models/delete-profile-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteProfileKey

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteProfileKey(request: Profiles.DeleteProfileKeyRequest, options?: RequestOptions): ApiPromise<DeleteProfileKeyResponse, Profiles.DeleteProfileKeyError>`
- **Wire**: `POST /domains/{DomainName}/profiles/keys/delete`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteProfileKeyResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Profiles.DeleteProfileKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.DeleteProfileKeyRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `DomainsProfilesKeysDeleteRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsProfilesKeysDeleteRequest` | `domainsProfilesKeysDeleteRequestSchema` | `src/models/domains-profiles-keys-delete-request.ts` |
| `DeleteProfileKeyResponse` | `deleteProfileKeyResponseSchema` | `src/models/delete-profile-key-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteProfileObject

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteProfileObject(request: Profiles.DeleteProfileObjectRequest, options?: RequestOptions): ApiPromise<DeleteProfileObjectResponse, Profiles.DeleteProfileObjectError>`
- **Wire**: `POST /domains/{DomainName}/profiles/objects/delete`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteProfileObjectResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Profiles.DeleteProfileObjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.DeleteProfileObjectRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `DomainsProfilesObjectsDeleteRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsProfilesObjectsDeleteRequest` | `domainsProfilesObjectsDeleteRequestSchema` | `src/models/domains-profiles-objects-delete-request.ts` |
| `DeleteProfileObjectResponse` | `deleteProfileObjectResponseSchema` | `src/models/delete-profile-object-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listProfileHistoryRecords

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listProfileHistoryRecords(request: Profiles.ListProfileHistoryRecordsRequest, options?: RequestOptions): ApiPromise<ListProfileHistoryRecordsResponse, Profiles.ListProfileHistoryRecordsError>`
- **Wire**: `POST /domains/{DomainName}/profiles/history-records`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListProfileHistoryRecordsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Profiles.ListProfileHistoryRecordsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.ListProfileHistoryRecordsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `nextToken` | `query` | `next-token` | `string` | no |
| `maxResults` | `query` | `max-results` | `number` | no |
| `body` | `body` | — | `DomainsProfilesHistoryRecordsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsProfilesHistoryRecordsRequest` | `domainsProfilesHistoryRecordsRequestSchema` | `src/models/domains-profiles-history-records-request.ts` |
| `ListProfileHistoryRecordsResponse` | `listProfileHistoryRecordsResponseSchema` | `src/models/list-profile-history-records-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listProfileObjects

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listProfileObjects(request: Profiles.ListProfileObjectsRequest, options?: RequestOptions): ApiPromise<ListProfileObjectsResponse, Profiles.ListProfileObjectsError>`
- **Wire**: `POST /domains/{DomainName}/profiles/objects`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListProfileObjectsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Profiles.ListProfileObjectsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.ListProfileObjectsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `nextToken` | `query` | `next-token` | `string` | no |
| `maxResults` | `query` | `max-results` | `number` | no |
| `body` | `body` | — | `DomainsProfilesObjectsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsProfilesObjectsRequest` | `domainsProfilesObjectsRequestSchema` | `src/models/domains-profiles-objects-request.ts` |
| `ListProfileObjectsResponse` | `listProfileObjectsResponseSchema` | `src/models/list-profile-objects-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listRuleBasedMatches

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listRuleBasedMatches(request: Profiles.ListRuleBasedMatchesRequest, options?: RequestOptions): ApiPromise<ListRuleBasedMatchesResponse, Profiles.ListRuleBasedMatchesError>`
- **Wire**: `GET /domains/{DomainName}/profiles/ruleBasedMatches`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListRuleBasedMatchesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Profiles.ListRuleBasedMatchesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.ListRuleBasedMatchesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `nextToken` | `query` | `next-token` | `string` | no |
| `maxResults` | `query` | `max-results` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListRuleBasedMatchesResponse` | `listRuleBasedMatchesResponseSchema` | `src/models/list-rule-based-matches-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### mergeProfiles

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `mergeProfiles(request: Profiles.MergeProfilesRequest, options?: RequestOptions): ApiPromise<MergeProfilesResponse, Profiles.MergeProfilesError>`
- **Wire**: `POST /domains/{DomainName}/profiles/objects/merge`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `MergeProfilesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Profiles.MergeProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.MergeProfilesRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `DomainsProfilesObjectsMergeRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsProfilesObjectsMergeRequest` | `domainsProfilesObjectsMergeRequestSchema` | `src/models/domains-profiles-objects-merge-request.ts` |
| `MergeProfilesResponse` | `mergeProfilesResponseSchema` | `src/models/merge-profiles-response.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### putProfileObject

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `putProfileObject(request: Profiles.PutProfileObjectRequest, options?: RequestOptions): ApiPromise<PutProfileObjectResponse, Profiles.PutProfileObjectError>`
- **Wire**: `PUT /domains/{DomainName}/profiles/objects`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutProfileObjectResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Profiles.PutProfileObjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.PutProfileObjectRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `DomainsProfilesObjectsRequestPutProfileObject` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsProfilesObjectsRequestPutProfileObject` | `domainsProfilesObjectsRequestPutProfileObjectSchema` | `src/models/domains-profiles-objects-request-put-profile-object.ts` |
| `PutProfileObjectResponse` | `putProfileObjectResponseSchema` | `src/models/put-profile-object-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchProfiles

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `searchProfiles(request: Profiles.SearchProfilesRequest, options?: RequestOptions): ApiPromise<SearchProfilesResponse, Profiles.SearchProfilesError>`
- **Wire**: `POST /domains/{DomainName}/profiles/search`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchProfilesResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Profiles.SearchProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.SearchProfilesRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `nextToken` | `query` | `next-token` | `string` | no |
| `maxResults` | `query` | `max-results` | `number` | no |
| `body` | `body` | — | `DomainsProfilesSearchRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsProfilesSearchRequest` | `domainsProfilesSearchRequestSchema` | `src/models/domains-profiles-search-request.ts` |
| `SearchProfilesResponse` | `searchProfilesResponseSchema` | `src/models/search-profiles-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateProfile

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateProfile(request: Profiles.UpdateProfileRequest, options?: RequestOptions): ApiPromise<UpdateProfileResponse, Profiles.UpdateProfileError>`
- **Wire**: `PUT /domains/{DomainName}/profiles`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateProfileResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Profiles.UpdateProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Profiles.UpdateProfileRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `body` | `body` | — | `DomainsProfilesRequestUpdateProfile` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsProfilesRequestUpdateProfile` | `domainsProfilesRequestUpdateProfileSchema` | `src/models/domains-profiles-request-update-profile.ts` |
| `UpdateProfileResponse` | `updateProfileResponseSchema` | `src/models/update-profile-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

