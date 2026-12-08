<!-- Generated file — do not edit; regenerated with the SDK. -->

# Association — operations

Accessor: `client.association` · Source: `src/resources/association.ts` · 10 operations · Request and error types: namespace `Association`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-connect`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateAnalyticsDataSet

- **Signature**: `associateAnalyticsDataSet(request: Association.AssociateAnalyticsDataSetRequest, options?: RequestOptions): ApiPromise<AssociateAnalyticsDataSetResponse, Association.AssociateAnalyticsDataSetError>`
- **Wire**: `PUT /analytics-data/instance/{InstanceId}/association`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AssociateAnalyticsDataSetResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Association.AssociateAnalyticsDataSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Association.AssociateAnalyticsDataSetRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `AnalyticsDataInstanceAssociationRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AnalyticsDataInstanceAssociationRequest` | `analyticsDataInstanceAssociationRequestSchema` | `src/models/analytics-data-instance-association-request.ts` |
| `AssociateAnalyticsDataSetResponse` | `associateAnalyticsDataSetResponseSchema` | `src/models/associate-analytics-data-set-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### batchAssociateAnalyticsDataSet

- **Signature**: `batchAssociateAnalyticsDataSet(request: Association.BatchAssociateAnalyticsDataSetRequest, options?: RequestOptions): ApiPromise<BatchAssociateAnalyticsDataSetResponse, Association.BatchAssociateAnalyticsDataSetError>`
- **Wire**: `PUT /analytics-data/instance/{InstanceId}/associations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchAssociateAnalyticsDataSetResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Association.BatchAssociateAnalyticsDataSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Association.BatchAssociateAnalyticsDataSetRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `AnalyticsDataInstanceAssociationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AnalyticsDataInstanceAssociationsRequest` | `analyticsDataInstanceAssociationsRequestSchema` | `src/models/analytics-data-instance-associations-request.ts` |
| `BatchAssociateAnalyticsDataSetResponse` | `batchAssociateAnalyticsDataSetResponseSchema` | `src/models/batch-associate-analytics-data-set-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### batchDisassociateAnalyticsDataSet

- **Signature**: `batchDisassociateAnalyticsDataSet(request: Association.BatchDisassociateAnalyticsDataSetRequest, options?: RequestOptions): ApiPromise<BatchDisassociateAnalyticsDataSetResponse, Association.BatchDisassociateAnalyticsDataSetError>`
- **Wire**: `POST /analytics-data/instance/{InstanceId}/associations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchDisassociateAnalyticsDataSetResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Association.BatchDisassociateAnalyticsDataSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Association.BatchDisassociateAnalyticsDataSetRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `AnalyticsDataInstanceAssociationsRequestBatchDisassociateAnalyticsDataSet` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AnalyticsDataInstanceAssociationsRequestBatchDisassociateAnalyticsDataSet` | `analyticsDataInstanceAssociationsRequestBatchDisassociateAnalyticsDataSetSchema` | `src/models/analytics-data-instance-associations-request-batch-disassociate-analytics-data-set.ts` |
| `BatchDisassociateAnalyticsDataSetResponse` | `batchDisassociateAnalyticsDataSetResponseSchema` | `src/models/batch-disassociate-analytics-data-set-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### createDataIntegrationAssociation

- **Server**: `defaultAmazonConnectServiceApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createDataIntegrationAssociation(request: Association.CreateDataIntegrationAssociationRequest, options?: RequestOptions): ApiPromise<CreateDataIntegrationAssociationResponse, Association.CreateDataIntegrationAssociationError>`
- **Wire**: `POST /dataIntegrations/{DataIntegrationIdentifier}/associations`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDataIntegrationAssociationResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Association.CreateDataIntegrationAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceError"` [500] `InternalServiceError` · `"appIntegrationsInvalidRequestException"` [400] `AppIntegrationsInvalidRequestException` · `"appIntegrationsResourceNotFoundException"` [404] `AppIntegrationsResourceNotFoundException` · `"resourceQuotaExceededException"` [429] `ResourceQuotaExceededException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Association.CreateDataIntegrationAssociationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dataIntegrationIdentifier` | `path` | `DataIntegrationIdentifier` | `string` | yes |
| `body` | `body` | — | `DataIntegrationsAssociationsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataIntegrationsAssociationsRequest` | `dataIntegrationsAssociationsRequestSchema` | `src/models/data-integrations-associations-request.ts` |
| `CreateDataIntegrationAssociationResponse` | `createDataIntegrationAssociationResponseSchema` | `src/models/create-data-integration-association-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceError` | `internalServiceErrorSchema` | `src/models/internal-service-error.ts` |
| `AppIntegrationsInvalidRequestException` | `appIntegrationsInvalidRequestExceptionSchema` | `src/models/app-integrations-invalid-request-exception.ts` |
| `AppIntegrationsResourceNotFoundException` | `appIntegrationsResourceNotFoundExceptionSchema` | `src/models/app-integrations-resource-not-found-exception.ts` |
| `ResourceQuotaExceededException` | `resourceQuotaExceededExceptionSchema` | `src/models/resource-quota-exceeded-exception.ts` |

### disassociateAnalyticsDataSet

- **Signature**: `disassociateAnalyticsDataSet(request: Association.DisassociateAnalyticsDataSetRequest, options?: RequestOptions): ApiPromise<string, Association.DisassociateAnalyticsDataSetError>`
- **Wire**: `POST /analytics-data/instance/{InstanceId}/association`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Association.DisassociateAnalyticsDataSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Association.DisassociateAnalyticsDataSetRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `body` | `body` | — | `AnalyticsDataInstanceAssociationRequestDisassociateAnalyticsDataSet` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AnalyticsDataInstanceAssociationRequestDisassociateAnalyticsDataSet` | `analyticsDataInstanceAssociationRequestDisassociateAnalyticsDataSetSchema` | `src/models/analytics-data-instance-association-request-disassociate-analytics-data-set.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listAnalyticsDataAssociations

- **Signature**: `listAnalyticsDataAssociations(request: Association.ListAnalyticsDataAssociationsRequest, options?: RequestOptions): ApiPromise<ListAnalyticsDataAssociationsResponse, Association.ListAnalyticsDataAssociationsError>`
- **Wire**: `GET /analytics-data/instance/{InstanceId}/association`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAnalyticsDataAssociationsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Association.ListAnalyticsDataAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServiceException"` [500] `InternalServiceException` · `"invalidParameterException"` [400] `InvalidParameterException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Association.ListAnalyticsDataAssociationsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `instanceId` | `path` | `InstanceId` | `string` | yes |
| `dataSetId` | `query` | `DataSetId` | `string` | no |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListAnalyticsDataAssociationsResponse` | `listAnalyticsDataAssociationsResponseSchema` | `src/models/list-analytics-data-associations-response.ts` |
| `InternalServiceException` | `internalServiceExceptionSchema` | `src/models/internal-service-exception.ts` |
| `InvalidParameterException` | `invalidParameterExceptionSchema` | `src/models/invalid-parameter-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listApplicationAssociations

- **Server**: `defaultAmazonConnectServiceApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listApplicationAssociations(request: Association.ListApplicationAssociationsRequest, options?: RequestOptions): ApiPromise<ListApplicationAssociationsResponse, Association.ListApplicationAssociationsError>`
- **Wire**: `GET /applications/{ApplicationId}/associations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListApplicationAssociationsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Association.ListApplicationAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceError"` [500] `InternalServiceError` · `"appIntegrationsInvalidRequestException"` [400] `AppIntegrationsInvalidRequestException` · `"appIntegrationsResourceNotFoundException"` [404] `AppIntegrationsResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Association.ListApplicationAssociationsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `applicationId` | `path` | `ApplicationId` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListApplicationAssociationsResponse` | `listApplicationAssociationsResponseSchema` | `src/models/list-application-associations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceError` | `internalServiceErrorSchema` | `src/models/internal-service-error.ts` |
| `AppIntegrationsInvalidRequestException` | `appIntegrationsInvalidRequestExceptionSchema` | `src/models/app-integrations-invalid-request-exception.ts` |
| `AppIntegrationsResourceNotFoundException` | `appIntegrationsResourceNotFoundExceptionSchema` | `src/models/app-integrations-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listDataIntegrationAssociations

- **Server**: `defaultAmazonConnectServiceApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listDataIntegrationAssociations(request: Association.ListDataIntegrationAssociationsRequest, options?: RequestOptions): ApiPromise<ListDataIntegrationAssociationsResponse, Association.ListDataIntegrationAssociationsError>`
- **Wire**: `GET /dataIntegrations/{DataIntegrationIdentifier}/associations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDataIntegrationAssociationsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Association.ListDataIntegrationAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceError"` [500] `InternalServiceError` · `"appIntegrationsInvalidRequestException"` [400] `AppIntegrationsInvalidRequestException` · `"appIntegrationsResourceNotFoundException"` [404] `AppIntegrationsResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Association.ListDataIntegrationAssociationsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dataIntegrationIdentifier` | `path` | `DataIntegrationIdentifier` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDataIntegrationAssociationsResponse` | `listDataIntegrationAssociationsResponseSchema` | `src/models/list-data-integration-associations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceError` | `internalServiceErrorSchema` | `src/models/internal-service-error.ts` |
| `AppIntegrationsInvalidRequestException` | `appIntegrationsInvalidRequestExceptionSchema` | `src/models/app-integrations-invalid-request-exception.ts` |
| `AppIntegrationsResourceNotFoundException` | `appIntegrationsResourceNotFoundExceptionSchema` | `src/models/app-integrations-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listEventIntegrationAssociations

- **Server**: `defaultAmazonConnectServiceApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listEventIntegrationAssociations(request: Association.ListEventIntegrationAssociationsRequest, options?: RequestOptions): ApiPromise<ListEventIntegrationAssociationsResponse, Association.ListEventIntegrationAssociationsError>`
- **Wire**: `GET /eventIntegrations/{EventIntegrationName}/associations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListEventIntegrationAssociationsResponse`
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Association.ListEventIntegrationAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceError"` [500] `InternalServiceError` · `"appIntegrationsInvalidRequestException"` [400] `AppIntegrationsInvalidRequestException` · `"appIntegrationsResourceNotFoundException"` [404] `AppIntegrationsResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Association.ListEventIntegrationAssociationsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `eventIntegrationName` | `path` | `EventIntegrationName` | `string` | yes |
| `nextToken` | `query` | — | `string` | no |
| `maxResults` | `query` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListEventIntegrationAssociationsResponse` | `listEventIntegrationAssociationsResponseSchema` | `src/models/list-event-integration-associations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceError` | `internalServiceErrorSchema` | `src/models/internal-service-error.ts` |
| `AppIntegrationsInvalidRequestException` | `appIntegrationsInvalidRequestExceptionSchema` | `src/models/app-integrations-invalid-request-exception.ts` |
| `AppIntegrationsResourceNotFoundException` | `appIntegrationsResourceNotFoundExceptionSchema` | `src/models/app-integrations-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateDataIntegrationAssociation

- **Server**: `defaultAmazonConnectServiceApplicationsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateDataIntegrationAssociation(request: Association.UpdateDataIntegrationAssociationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Association.UpdateDataIntegrationAssociationError>`
- **Wire**: `PATCH /dataIntegrations/{DataIntegrationIdentifier}/associations/{DataIntegrationAssociationIdentifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonConnectError` with `kind: "api"`, an instance of `Association.UpdateDataIntegrationAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServiceError"` [500] `InternalServiceError` · `"appIntegrationsInvalidRequestException"` [400] `AppIntegrationsInvalidRequestException` · `"appIntegrationsResourceNotFoundException"` [404] `AppIntegrationsResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Association.UpdateDataIntegrationAssociationRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `dataIntegrationIdentifier` | `path` | `DataIntegrationIdentifier` | `string` | yes |
| `dataIntegrationAssociationIdentifier` | `path` | `DataIntegrationAssociationIdentifier` | `string` | yes |
| `body` | `body` | — | `DataIntegrationsAssociationsRequestUpdateDataIntegrationAssociation` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DataIntegrationsAssociationsRequestUpdateDataIntegrationAssociation` | `dataIntegrationsAssociationsRequestUpdateDataIntegrationAssociationSchema` | `src/models/data-integrations-associations-request-update-data-integration-association.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServiceError` | `internalServiceErrorSchema` | `src/models/internal-service-error.ts` |
| `AppIntegrationsInvalidRequestException` | `appIntegrationsInvalidRequestExceptionSchema` | `src/models/app-integrations-invalid-request-exception.ts` |
| `AppIntegrationsResourceNotFoundException` | `appIntegrationsResourceNotFoundExceptionSchema` | `src/models/app-integrations-resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

