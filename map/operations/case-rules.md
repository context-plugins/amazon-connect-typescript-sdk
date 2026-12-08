<!-- Generated file — do not edit; regenerated with the SDK. -->

# CaseRules — operations

Accessor: `client.caseRules` · Source: `src/resources/case-rules.ts` · 3 operations · Request and error types: namespace `CaseRules`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCaseRule

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createCaseRule(request: CaseRules.CreateCaseRuleRequest, options?: RequestOptions): ApiPromise<CreateCaseRuleResponse, CaseRules.CreateCaseRuleError>`
- **Wire**: `POST /domains/{domainId}/case-rules`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateCaseRuleResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `CaseRules.CreateCaseRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"casesConflictException"` [409] `CasesConflictException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesServiceQuotaExceededException"` [402] `CasesServiceQuotaExceededException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CaseRules.CreateCaseRuleRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |
| `body` | `body` | `DomainsCaseRulesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsCaseRulesRequest` | `domainsCaseRulesRequestSchema` | `src/models/domains-case-rules-request.ts` |
| `CreateCaseRuleResponse` | `createCaseRuleResponseSchema` | `src/models/create-case-rule-response.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `CasesConflictException` | `casesConflictExceptionSchema` | `src/models/cases-conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesServiceQuotaExceededException` | `casesServiceQuotaExceededExceptionSchema` | `src/models/cases-service-quota-exceeded-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteCaseRule

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteCaseRule(request: CaseRules.DeleteCaseRuleRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CaseRules.DeleteCaseRuleError>`
- **Wire**: `DELETE /domains/{domainId}/case-rules/{caseRuleId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `CaseRules.DeleteCaseRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"casesConflictException"` [409] `CasesConflictException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CaseRules.DeleteCaseRuleRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |
| `caseRuleId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `CasesConflictException` | `casesConflictExceptionSchema` | `src/models/cases-conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |

### updateCaseRule

- **Server**: `defaultAmazonConnectServiceCaseRulesApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateCaseRule(request: CaseRules.UpdateCaseRuleRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CaseRules.UpdateCaseRuleError>`
- **Wire**: `PUT /domains/{domainId}/case-rules/{caseRuleId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `CaseRules.UpdateCaseRuleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"casesAccessDeniedException"` [403] `CasesAccessDeniedException` · `"casesConflictException"` [409] `CasesConflictException` · `"internalServerException"` [500] `InternalServerException` · `"casesResourceNotFoundException"` [404] `CasesResourceNotFoundException` · `"casesServiceQuotaExceededException"` [402] `CasesServiceQuotaExceededException` · `"casesThrottlingException"` [429] `CasesThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CaseRules.UpdateCaseRuleRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `domainId` | `path` | `string` | yes |
| `caseRuleId` | `path` | `string` | yes |
| `body` | `body` | `DomainsCaseRulesRequestUpdateCaseRule` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DomainsCaseRulesRequestUpdateCaseRule` | `domainsCaseRulesRequestUpdateCaseRuleSchema` | `src/models/domains-case-rules-request-update-case-rule.ts` |
| `CasesAccessDeniedException` | `casesAccessDeniedExceptionSchema` | `src/models/cases-access-denied-exception.ts` |
| `CasesConflictException` | `casesConflictExceptionSchema` | `src/models/cases-conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `CasesResourceNotFoundException` | `casesResourceNotFoundExceptionSchema` | `src/models/cases-resource-not-found-exception.ts` |
| `CasesServiceQuotaExceededException` | `casesServiceQuotaExceededExceptionSchema` | `src/models/cases-service-quota-exceeded-exception.ts` |
| `CasesThrottlingException` | `casesThrottlingExceptionSchema` | `src/models/cases-throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

