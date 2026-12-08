import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  analyticsDataInstanceAssociationRequestDisassociateAnalyticsDataSetSchema,
  type AnalyticsDataInstanceAssociationRequestDisassociateAnalyticsDataSet,
} from "../models/analytics-data-instance-association-request-disassociate-analytics-data-set.js";
import {
  analyticsDataInstanceAssociationRequestSchema,
  type AnalyticsDataInstanceAssociationRequest,
} from "../models/analytics-data-instance-association-request.js";
import {
  analyticsDataInstanceAssociationsRequestBatchDisassociateAnalyticsDataSetSchema,
  type AnalyticsDataInstanceAssociationsRequestBatchDisassociateAnalyticsDataSet,
} from "../models/analytics-data-instance-associations-request-batch-disassociate-analytics-data-set.js";
import {
  analyticsDataInstanceAssociationsRequestSchema,
  type AnalyticsDataInstanceAssociationsRequest,
} from "../models/analytics-data-instance-associations-request.js";
import {
  appIntegrationsInvalidRequestExceptionSchema,
  type AppIntegrationsInvalidRequestException,
} from "../models/app-integrations-invalid-request-exception.js";
import {
  appIntegrationsResourceNotFoundExceptionSchema,
  type AppIntegrationsResourceNotFoundException,
} from "../models/app-integrations-resource-not-found-exception.js";
import {
  associateAnalyticsDataSetResponseSchema,
  type AssociateAnalyticsDataSetResponse,
} from "../models/associate-analytics-data-set-response.js";
import {
  batchAssociateAnalyticsDataSetResponseSchema,
  type BatchAssociateAnalyticsDataSetResponse,
} from "../models/batch-associate-analytics-data-set-response.js";
import {
  batchDisassociateAnalyticsDataSetResponseSchema,
  type BatchDisassociateAnalyticsDataSetResponse,
} from "../models/batch-disassociate-analytics-data-set-response.js";
import {
  createDataIntegrationAssociationResponseSchema,
  type CreateDataIntegrationAssociationResponse,
} from "../models/create-data-integration-association-response.js";
import {
  dataIntegrationsAssociationsRequestUpdateDataIntegrationAssociationSchema,
  type DataIntegrationsAssociationsRequestUpdateDataIntegrationAssociation,
} from "../models/data-integrations-associations-request-update-data-integration-association.js";
import {
  dataIntegrationsAssociationsRequestSchema,
  type DataIntegrationsAssociationsRequest,
} from "../models/data-integrations-associations-request.js";
import { internalServiceErrorSchema, type InternalServiceError } from "../models/internal-service-error.js";
import {
  internalServiceExceptionSchema,
  type InternalServiceException,
} from "../models/internal-service-exception.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import {
  listAnalyticsDataAssociationsResponseSchema,
  type ListAnalyticsDataAssociationsResponse,
} from "../models/list-analytics-data-associations-response.js";
import {
  listApplicationAssociationsResponseSchema,
  type ListApplicationAssociationsResponse,
} from "../models/list-application-associations-response.js";
import {
  listDataIntegrationAssociationsResponseSchema,
  type ListDataIntegrationAssociationsResponse,
} from "../models/list-data-integration-associations-response.js";
import {
  listEventIntegrationAssociationsResponseSchema,
  type ListEventIntegrationAssociationsResponse,
} from "../models/list-event-integration-associations-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  resourceQuotaExceededExceptionSchema,
  type ResourceQuotaExceededException,
} from "../models/resource-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class Association {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Analytics Data Set
   *
   * @remarks
   * Associates the specified dataset for a Connect Customer instance with the target account. You
   * can associate only one dataset in a single call.
   *
   * @returns Success
   *
   * @throws {@link Association.AssociateAnalyticsDataSetError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateAnalyticsDataSet(
    request: Association.AssociateAnalyticsDataSetRequest,
    options?: RequestOptions,
  ): ApiPromise<AssociateAnalyticsDataSetResponse, Association.AssociateAnalyticsDataSetError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/analytics-data/instance/{InstanceId}/association"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => analyticsDataInstanceAssociationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: associateAnalyticsDataSetResponseSchema },
        errorFactory: Association.AssociateAnalyticsDataSetError,
      },
      options,
    );
  }

  /**
   * Batch Associate Analytics Data Set
   *
   * @remarks
   * Associates a list of analytics datasets for a given Connect Customer instance to a target
   * account. You can associate multiple datasets in a single call.
   *
   * @returns Success
   *
   * @throws {@link Association.BatchAssociateAnalyticsDataSetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchAssociateAnalyticsDataSet(
    request: Association.BatchAssociateAnalyticsDataSetRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchAssociateAnalyticsDataSetResponse, Association.BatchAssociateAnalyticsDataSetError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/analytics-data/instance/{InstanceId}/associations"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => analyticsDataInstanceAssociationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchAssociateAnalyticsDataSetResponseSchema },
        errorFactory: Association.BatchAssociateAnalyticsDataSetError,
      },
      options,
    );
  }

  /**
   * Batch Disassociate Analytics Data Set
   *
   * @remarks
   * Removes a list of analytics datasets associated with a given Connect Customer instance. You can
   * disassociate multiple datasets in a single call.
   *
   * @returns Success
   *
   * @throws {@link Association.BatchDisassociateAnalyticsDataSetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchDisassociateAnalyticsDataSet(
    request: Association.BatchDisassociateAnalyticsDataSetRequest,
    options?: RequestOptions,
  ): ApiPromise<
    BatchDisassociateAnalyticsDataSetResponse,
    Association.BatchDisassociateAnalyticsDataSetError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/analytics-data/instance/{InstanceId}/associations"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => analyticsDataInstanceAssociationsRequestBatchDisassociateAnalyticsDataSetSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: batchDisassociateAnalyticsDataSetResponseSchema },
        errorFactory: Association.BatchDisassociateAnalyticsDataSetError,
      },
      options,
    );
  }

  /**
   * Create Data Integration Association
   *
   * @remarks
   * Creates and persists a DataIntegrationAssociation resource.
   *
   * @returns Success
   *
   * @throws {@link Association.CreateDataIntegrationAssociationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDataIntegrationAssociation(
    request: Association.CreateDataIntegrationAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateDataIntegrationAssociationResponse, Association.CreateDataIntegrationAssociationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceApplicationsApi(
          "/dataIntegrations/{DataIntegrationIdentifier}/associations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DataIntegrationIdentifier", value: request.dataIntegrationIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dataIntegrationsAssociationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDataIntegrationAssociationResponseSchema },
        errorFactory: Association.CreateDataIntegrationAssociationError,
      },
      options,
    );
  }

  /**
   * Disassociate Analytics Data Set
   *
   * @remarks
   * Removes the dataset ID associated with a given Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link Association.DisassociateAnalyticsDataSetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateAnalyticsDataSet(
    request: Association.DisassociateAnalyticsDataSetRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Association.DisassociateAnalyticsDataSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/analytics-data/instance/{InstanceId}/association"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => analyticsDataInstanceAssociationRequestDisassociateAnalyticsDataSetSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Association.DisassociateAnalyticsDataSetError,
      },
      options,
    );
  }

  /**
   * List Analytics Data Associations
   *
   * @remarks
   * Lists the association status of requested dataset ID for a given Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link Association.ListAnalyticsDataAssociationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAnalyticsDataAssociations(
    request: Association.ListAnalyticsDataAssociationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAnalyticsDataAssociationsResponse, Association.ListAnalyticsDataAssociationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/analytics-data/instance/{InstanceId}/association"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "DataSetId", value: request.dataSetId, schema: s.optional(s.string()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAnalyticsDataAssociationsResponseSchema },
        errorFactory: Association.ListAnalyticsDataAssociationsError,
      },
      options,
    );
  }

  /**
   * List Application Associations
   *
   * @remarks
   * Returns a paginated list of application associations for an application.
   *
   * @returns Success
   *
   * @throws {@link Association.ListApplicationAssociationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listApplicationAssociations(
    request: Association.ListApplicationAssociationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListApplicationAssociationsResponse, Association.ListApplicationAssociationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonConnectServiceApplicationsApi(
          "/applications/{ApplicationId}/associations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ApplicationId", value: request.applicationId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listApplicationAssociationsResponseSchema },
        errorFactory: Association.ListApplicationAssociationsError,
      },
      options,
    );
  }

  /**
   * List Data Integration Associations
   *
   * @remarks
   * Returns a paginated list of DataIntegration associations in the account. You cannot create a
   * DataIntegration association for a DataIntegration that has been previously associated. Use a
   * different DataIntegration, or recreate the DataIntegration using the CreateDataIntegration API.
   *
   * @returns Success
   *
   * @throws {@link Association.ListDataIntegrationAssociationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDataIntegrationAssociations(
    request: Association.ListDataIntegrationAssociationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDataIntegrationAssociationsResponse, Association.ListDataIntegrationAssociationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonConnectServiceApplicationsApi(
          "/dataIntegrations/{DataIntegrationIdentifier}/associations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DataIntegrationIdentifier", value: request.dataIntegrationIdentifier, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDataIntegrationAssociationsResponseSchema },
        errorFactory: Association.ListDataIntegrationAssociationsError,
      },
      options,
    );
  }

  /**
   * List Event Integration Associations
   *
   * @remarks
   * Returns a paginated list of event integration associations in the account.
   *
   * @returns Success
   *
   * @throws {@link Association.ListEventIntegrationAssociationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEventIntegrationAssociations(
    request: Association.ListEventIntegrationAssociationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListEventIntegrationAssociationsResponse, Association.ListEventIntegrationAssociationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonConnectServiceApplicationsApi(
          "/eventIntegrations/{EventIntegrationName}/associations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "EventIntegrationName", value: request.eventIntegrationName, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listEventIntegrationAssociationsResponseSchema },
        errorFactory: Association.ListEventIntegrationAssociationsError,
      },
      options,
    );
  }

  /**
   * Update Data Integration Association
   *
   * @remarks
   * Updates and persists a DataIntegrationAssociation resource. Updating a
   * DataIntegrationAssociation with ExecutionConfiguration will rerun the on-demand job.
   *
   * @returns Success
   *
   * @throws {@link Association.UpdateDataIntegrationAssociationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDataIntegrationAssociation(
    request: Association.UpdateDataIntegrationAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Association.UpdateDataIntegrationAssociationError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAmazonConnectServiceApplicationsApi(
          "/dataIntegrations/{DataIntegrationIdentifier}/associations/{DataIntegrationAssociationIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DataIntegrationIdentifier", value: request.dataIntegrationIdentifier, schema: s.string() },
          {
            name: "DataIntegrationAssociationIdentifier",
            value: request.dataIntegrationAssociationIdentifier,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => dataIntegrationsAssociationsRequestUpdateDataIntegrationAssociationSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Association.UpdateDataIntegrationAssociationError,
      },
      options,
    );
  }
}

export namespace Association {
  export type AssociateAnalyticsDataSetRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: AnalyticsDataInstanceAssociationRequest;
  };

  export class AssociateAnalyticsDataSetError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateAnalyticsDataSetError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type BatchAssociateAnalyticsDataSetRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: AnalyticsDataInstanceAssociationsRequest;
  };

  export class BatchAssociateAnalyticsDataSetError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchAssociateAnalyticsDataSetError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type BatchDisassociateAnalyticsDataSetRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: AnalyticsDataInstanceAssociationsRequestBatchDisassociateAnalyticsDataSet;
  };

  export class BatchDisassociateAnalyticsDataSetError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchDisassociateAnalyticsDataSetError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type CreateDataIntegrationAssociationRequest = {
    /** A unique identifier for the DataIntegration. */
    dataIntegrationIdentifier: string;
    body?: DataIntegrationsAssociationsRequest;
  };

  export class CreateDataIntegrationAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceError", InternalServiceError>
      | Declared<"appIntegrationsInvalidRequestException", AppIntegrationsInvalidRequestException>
      | Declared<"appIntegrationsResourceNotFoundException", AppIntegrationsResourceNotFoundException>
      | Declared<"resourceQuotaExceededException", ResourceQuotaExceededException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDataIntegrationAssociationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 500, kind: "internalServiceError", decode: { kind: "json", schema: internalServiceErrorSchema } },
      {
        on: 400,
        kind: "appIntegrationsInvalidRequestException",
        decode: { kind: "json", schema: appIntegrationsInvalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "appIntegrationsResourceNotFoundException",
        decode: { kind: "json", schema: appIntegrationsResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "resourceQuotaExceededException",
        decode: { kind: "json", schema: resourceQuotaExceededExceptionSchema },
      },
    ];
  }

  export type DisassociateAnalyticsDataSetRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: AnalyticsDataInstanceAssociationRequestDisassociateAnalyticsDataSet;
  };

  export class DisassociateAnalyticsDataSetError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateAnalyticsDataSetError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListAnalyticsDataAssociationsRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the dataset to get the association status. */
    dataSetId?: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListAnalyticsDataAssociationsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAnalyticsDataAssociationsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListApplicationAssociationsRequest = {
    /** A unique identifier for the Application. */
    applicationId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListApplicationAssociationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceError", InternalServiceError>
      | Declared<"appIntegrationsInvalidRequestException", AppIntegrationsInvalidRequestException>
      | Declared<"appIntegrationsResourceNotFoundException", AppIntegrationsResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListApplicationAssociationsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 500, kind: "internalServiceError", decode: { kind: "json", schema: internalServiceErrorSchema } },
      {
        on: 400,
        kind: "appIntegrationsInvalidRequestException",
        decode: { kind: "json", schema: appIntegrationsInvalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "appIntegrationsResourceNotFoundException",
        decode: { kind: "json", schema: appIntegrationsResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListDataIntegrationAssociationsRequest = {
    /** A unique identifier for the DataIntegration. */
    dataIntegrationIdentifier: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListDataIntegrationAssociationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceError", InternalServiceError>
      | Declared<"appIntegrationsInvalidRequestException", AppIntegrationsInvalidRequestException>
      | Declared<"appIntegrationsResourceNotFoundException", AppIntegrationsResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDataIntegrationAssociationsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 500, kind: "internalServiceError", decode: { kind: "json", schema: internalServiceErrorSchema } },
      {
        on: 400,
        kind: "appIntegrationsInvalidRequestException",
        decode: { kind: "json", schema: appIntegrationsInvalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "appIntegrationsResourceNotFoundException",
        decode: { kind: "json", schema: appIntegrationsResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListEventIntegrationAssociationsRequest = {
    /** The name of the event integration. */
    eventIntegrationName: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListEventIntegrationAssociationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceError", InternalServiceError>
      | Declared<"appIntegrationsInvalidRequestException", AppIntegrationsInvalidRequestException>
      | Declared<"appIntegrationsResourceNotFoundException", AppIntegrationsResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEventIntegrationAssociationsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 500, kind: "internalServiceError", decode: { kind: "json", schema: internalServiceErrorSchema } },
      {
        on: 400,
        kind: "appIntegrationsInvalidRequestException",
        decode: { kind: "json", schema: appIntegrationsInvalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "appIntegrationsResourceNotFoundException",
        decode: { kind: "json", schema: appIntegrationsResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateDataIntegrationAssociationRequest = {
    /** A unique identifier for the DataIntegration. */
    dataIntegrationIdentifier: string;
    /** A unique identifier. of the DataIntegrationAssociation resource */
    dataIntegrationAssociationIdentifier: string;
    body?: DataIntegrationsAssociationsRequestUpdateDataIntegrationAssociation;
  };

  export class UpdateDataIntegrationAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceError", InternalServiceError>
      | Declared<"appIntegrationsInvalidRequestException", AppIntegrationsInvalidRequestException>
      | Declared<"appIntegrationsResourceNotFoundException", AppIntegrationsResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDataIntegrationAssociationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 500, kind: "internalServiceError", decode: { kind: "json", schema: internalServiceErrorSchema } },
      {
        on: 400,
        kind: "appIntegrationsInvalidRequestException",
        decode: { kind: "json", schema: appIntegrationsInvalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "appIntegrationsResourceNotFoundException",
        decode: { kind: "json", schema: appIntegrationsResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }
}
