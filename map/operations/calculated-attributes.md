<!-- Generated file — do not edit; regenerated with the SDK. -->

# CalculatedAttributes — operations

Accessor: `client.calculatedAttributes` · Source: `src/resources/calculated-attributes.ts` · 7 operations · Request and error types: namespace `CalculatedAttributes`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCalculatedAttributeDefinition

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createCalculatedAttributeDefinition(request: CalculatedAttributes.CreateCalculatedAttributeDefinitionRequest, options?: RequestOptions): ApiPromise<CreateCalculatedAttributeDefinitionResponse, CalculatedAttributes.CreateCalculatedAttributeDefinitionError>`
- **Wire**: `POST /domains/{DomainName}/calculated-attributes/{CalculatedAttributeName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateCalculatedAttributeDefinitionResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `CalculatedAttributes.CreateCalculatedAttributeDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CalculatedAttributes.CreateCalculatedAttributeDefinitionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `calculatedAttributeName` | `path` | `CalculatedAttributeName` | `string` | yes |
| `body` | `body` | — | `DomainsCalculatedAttributesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsCalculatedAttributesRequest` | `domainsCalculatedAttributesRequestSchema` | `src/models/domains-calculated-attributes-request.ts` |
| `CreateCalculatedAttributeDefinitionResponse` | `createCalculatedAttributeDefinitionResponseSchema` | `src/models/create-calculated-attribute-definition-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteCalculatedAttributeDefinition

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteCalculatedAttributeDefinition(request: CalculatedAttributes.DeleteCalculatedAttributeDefinitionRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CalculatedAttributes.DeleteCalculatedAttributeDefinitionError>`
- **Wire**: `DELETE /domains/{DomainName}/calculated-attributes/{CalculatedAttributeName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `CalculatedAttributes.DeleteCalculatedAttributeDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CalculatedAttributes.DeleteCalculatedAttributeDefinitionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `calculatedAttributeName` | `path` | `CalculatedAttributeName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getCalculatedAttributeDefinition

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCalculatedAttributeDefinition(request: CalculatedAttributes.GetCalculatedAttributeDefinitionRequest, options?: RequestOptions): ApiPromise<GetCalculatedAttributeDefinitionResponse, CalculatedAttributes.GetCalculatedAttributeDefinitionError>`
- **Wire**: `GET /domains/{DomainName}/calculated-attributes/{CalculatedAttributeName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCalculatedAttributeDefinitionResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `CalculatedAttributes.GetCalculatedAttributeDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CalculatedAttributes.GetCalculatedAttributeDefinitionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `calculatedAttributeName` | `path` | `CalculatedAttributeName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCalculatedAttributeDefinitionResponse` | `getCalculatedAttributeDefinitionResponseSchema` | `src/models/get-calculated-attribute-definition-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### getCalculatedAttributeForProfile

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getCalculatedAttributeForProfile(request: CalculatedAttributes.GetCalculatedAttributeForProfileRequest, options?: RequestOptions): ApiPromise<GetCalculatedAttributeForProfileResponse, CalculatedAttributes.GetCalculatedAttributeForProfileError>`
- **Wire**: `GET /domains/{DomainName}/profile/{ProfileId}/calculated-attributes/{CalculatedAttributeName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCalculatedAttributeForProfileResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `CalculatedAttributes.GetCalculatedAttributeForProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CalculatedAttributes.GetCalculatedAttributeForProfileRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `profileId` | `path` | `ProfileId` | `string` | yes |
| `calculatedAttributeName` | `path` | `CalculatedAttributeName` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCalculatedAttributeForProfileResponse` | `getCalculatedAttributeForProfileResponseSchema` | `src/models/get-calculated-attribute-for-profile-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listCalculatedAttributeDefinitions

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listCalculatedAttributeDefinitions(request: CalculatedAttributes.ListCalculatedAttributeDefinitionsRequest, options?: RequestOptions): ApiPromise<ListCalculatedAttributeDefinitionsResponse, CalculatedAttributes.ListCalculatedAttributeDefinitionsError>`
- **Wire**: `GET /domains/{DomainName}/calculated-attributes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCalculatedAttributeDefinitionsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `CalculatedAttributes.ListCalculatedAttributeDefinitionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CalculatedAttributes.ListCalculatedAttributeDefinitionsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `nextToken` | `query` | `next-token` | `string` | no |
| `maxResults` | `query` | `max-results` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCalculatedAttributeDefinitionsResponse` | `listCalculatedAttributeDefinitionsResponseSchema` | `src/models/list-calculated-attribute-definitions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listCalculatedAttributesForProfile

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listCalculatedAttributesForProfile(request: CalculatedAttributes.ListCalculatedAttributesForProfileRequest, options?: RequestOptions): ApiPromise<ListCalculatedAttributesForProfileResponse, CalculatedAttributes.ListCalculatedAttributesForProfileError>`
- **Wire**: `GET /domains/{DomainName}/profile/{ProfileId}/calculated-attributes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCalculatedAttributesForProfileResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `CalculatedAttributes.ListCalculatedAttributesForProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CalculatedAttributes.ListCalculatedAttributesForProfileRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `profileId` | `path` | `ProfileId` | `string` | yes |
| `nextToken` | `query` | `next-token` | `string` | no |
| `maxResults` | `query` | `max-results` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCalculatedAttributesForProfileResponse` | `listCalculatedAttributesForProfileResponseSchema` | `src/models/list-calculated-attributes-for-profile-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateCalculatedAttributeDefinition

- **Server**: `secondary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateCalculatedAttributeDefinition(request: CalculatedAttributes.UpdateCalculatedAttributeDefinitionRequest, options?: RequestOptions): ApiPromise<UpdateCalculatedAttributeDefinitionResponse, CalculatedAttributes.UpdateCalculatedAttributeDefinitionError>`
- **Wire**: `PUT /domains/{DomainName}/calculated-attributes/{CalculatedAttributeName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateCalculatedAttributeDefinitionResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `CalculatedAttributes.UpdateCalculatedAttributeDefinitionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"profileInternalServerException"` [500] `ProfileInternalServerException` · `"profileResourceNotFoundException"` [404] `ProfileResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CalculatedAttributes.UpdateCalculatedAttributeDefinitionRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `domainName` | `path` | `DomainName` | `string` | yes |
| `calculatedAttributeName` | `path` | `CalculatedAttributeName` | `string` | yes |
| `body` | `body` | — | `DomainsCalculatedAttributesRequestUpdateCalculatedAttributeDefinition` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsCalculatedAttributesRequestUpdateCalculatedAttributeDefinition` | `domainsCalculatedAttributesRequestUpdateCalculatedAttributeDefinitionSchema` | `src/models/domains-calculated-attributes-request-update-calculated-attribute-definition.ts` |
| `UpdateCalculatedAttributeDefinitionResponse` | `updateCalculatedAttributeDefinitionResponseSchema` | `src/models/update-calculated-attribute-definition-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `ProfileInternalServerException` | `profileInternalServerExceptionSchema` | `src/models/profile-internal-server-exception.ts` |
| `ProfileResourceNotFoundException` | `profileResourceNotFoundExceptionSchema` | `src/models/profile-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

