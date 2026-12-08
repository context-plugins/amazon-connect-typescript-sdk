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
  appIntegrationsInvalidRequestExceptionSchema,
  type AppIntegrationsInvalidRequestException,
} from "../models/app-integrations-invalid-request-exception.js";
import {
  appIntegrationsResourceNotFoundExceptionSchema,
  type AppIntegrationsResourceNotFoundException,
} from "../models/app-integrations-resource-not-found-exception.js";
import {
  createDataIntegrationResponseSchema,
  type CreateDataIntegrationResponse,
} from "../models/create-data-integration-response.js";
import {
  dataIntegrationsRequestUpdateDataIntegrationSchema,
  type DataIntegrationsRequestUpdateDataIntegration,
} from "../models/data-integrations-request-update-data-integration.js";
import {
  dataIntegrationsRequestSchema,
  type DataIntegrationsRequest,
} from "../models/data-integrations-request.js";
import {
  duplicateResourceExceptionSchema,
  type DuplicateResourceException,
} from "../models/duplicate-resource-exception.js";
import {
  getDataIntegrationResponseSchema,
  type GetDataIntegrationResponse,
} from "../models/get-data-integration-response.js";
import { internalServiceErrorSchema, type InternalServiceError } from "../models/internal-service-error.js";
import {
  listDataIntegrationsResponseSchema,
  type ListDataIntegrationsResponse,
} from "../models/list-data-integrations-response.js";
import {
  resourceQuotaExceededExceptionSchema,
  type ResourceQuotaExceededException,
} from "../models/resource-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class Dataintegrations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Data Integration
   *
   * @remarks
   * Creates and persists a DataIntegration resource. You cannot create a DataIntegration
   * association for a DataIntegration that has been previously associated. Use a different
   * DataIntegration, or recreate the DataIntegration using the CreateDataIntegration API.
   *
   * @returns Success
   *
   * @throws {@link Dataintegrations.CreateDataIntegrationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDataIntegration(
    request: Dataintegrations.CreateDataIntegrationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateDataIntegrationResponse, Dataintegrations.CreateDataIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceApplicationsApi("/dataIntegrations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dataIntegrationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDataIntegrationResponseSchema },
        errorFactory: Dataintegrations.CreateDataIntegrationError,
      },
      options,
    );
  }

  /**
   * Delete Data Integration
   *
   * @remarks
   * Deletes the DataIntegration. Only DataIntegrations that don't have any
   * DataIntegrationAssociations can be deleted. Deleting a DataIntegration also deletes the
   * underlying Amazon AppFlow flow and service linked role. You cannot create a DataIntegration
   * association for a DataIntegration that has been previously associated. Use a different
   * DataIntegration, or recreate the DataIntegration using the CreateDataIntegration API.
   *
   * @returns Success
   *
   * @throws {@link Dataintegrations.DeleteDataIntegrationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDataIntegration(
    request: Dataintegrations.DeleteDataIntegrationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Dataintegrations.DeleteDataIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonConnectServiceApplicationsApi(
          "/dataIntegrations/{DataIntegrationIdentifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DataIntegrationIdentifier", value: request.dataIntegrationIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Dataintegrations.DeleteDataIntegrationError,
      },
      options,
    );
  }

  /**
   * Get Data Integration
   *
   * @remarks
   * Returns information about the DataIntegration. You cannot create a DataIntegration association
   * for a DataIntegration that has been previously associated. Use a different DataIntegration, or
   * recreate the DataIntegration using the CreateDataIntegration API.
   *
   * @returns Success
   *
   * @throws {@link Dataintegrations.GetDataIntegrationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDataIntegration(
    request: Dataintegrations.GetDataIntegrationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDataIntegrationResponse, Dataintegrations.GetDataIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonConnectServiceApplicationsApi(
          "/dataIntegrations/{Identifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDataIntegrationResponseSchema },
        errorFactory: Dataintegrations.GetDataIntegrationError,
      },
      options,
    );
  }

  /**
   * List Data Integrations
   *
   * @remarks
   * Returns a paginated list of DataIntegrations in the account. You cannot create a
   * DataIntegration association for a DataIntegration that has been previously associated. Use a
   * different DataIntegration, or recreate the DataIntegration using the CreateDataIntegration API.
   *
   * @returns Success
   *
   * @throws {@link Dataintegrations.ListDataIntegrationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDataIntegrations(
    request: Dataintegrations.ListDataIntegrationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListDataIntegrationsResponse, Dataintegrations.ListDataIntegrationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonConnectServiceApplicationsApi("/dataIntegrations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDataIntegrationsResponseSchema },
        errorFactory: Dataintegrations.ListDataIntegrationsError,
      },
      options,
    );
  }

  /**
   * Update Data Integration
   *
   * @remarks
   * Updates the description of a DataIntegration. You cannot create a DataIntegration association
   * for a DataIntegration that has been previously associated. Use a different DataIntegration, or
   * recreate the DataIntegration using the CreateDataIntegration API.
   *
   * @returns Success
   *
   * @throws {@link Dataintegrations.UpdateDataIntegrationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDataIntegration(
    request: Dataintegrations.UpdateDataIntegrationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Dataintegrations.UpdateDataIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAmazonConnectServiceApplicationsApi(
          "/dataIntegrations/{Identifier}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Identifier", value: request.identifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dataIntegrationsRequestUpdateDataIntegrationSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Dataintegrations.UpdateDataIntegrationError,
      },
      options,
    );
  }
}

export namespace Dataintegrations {
  export type CreateDataIntegrationRequest = {
    body?: DataIntegrationsRequest;
  };

  export class CreateDataIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"duplicateResourceException", DuplicateResourceException>
      | Declared<"internalServiceError", InternalServiceError>
      | Declared<"appIntegrationsInvalidRequestException", AppIntegrationsInvalidRequestException>
      | Declared<"resourceQuotaExceededException", ResourceQuotaExceededException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDataIntegrationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "duplicateResourceException",
        decode: { kind: "json", schema: duplicateResourceExceptionSchema },
      },
      { on: 500, kind: "internalServiceError", decode: { kind: "json", schema: internalServiceErrorSchema } },
      {
        on: 400,
        kind: "appIntegrationsInvalidRequestException",
        decode: { kind: "json", schema: appIntegrationsInvalidRequestExceptionSchema },
      },
      {
        on: 429,
        kind: "resourceQuotaExceededException",
        decode: { kind: "json", schema: resourceQuotaExceededExceptionSchema },
      },
    ];
  }

  export type DeleteDataIntegrationRequest = {
    /** A unique identifier for the DataIntegration. */
    dataIntegrationIdentifier: string;
  };

  export class DeleteDataIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceError", InternalServiceError>
      | Declared<"appIntegrationsInvalidRequestException", AppIntegrationsInvalidRequestException>
      | Declared<"appIntegrationsResourceNotFoundException", AppIntegrationsResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDataIntegrationError> = [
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

  export type GetDataIntegrationRequest = {
    /** A unique identifier. */
    identifier: string;
  };

  export class GetDataIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceError", InternalServiceError>
      | Declared<"appIntegrationsInvalidRequestException", AppIntegrationsInvalidRequestException>
      | Declared<"appIntegrationsResourceNotFoundException", AppIntegrationsResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDataIntegrationError> = [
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

  export type ListDataIntegrationsRequest = {
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListDataIntegrationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceError", InternalServiceError>
      | Declared<"appIntegrationsInvalidRequestException", AppIntegrationsInvalidRequestException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDataIntegrationsError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateDataIntegrationRequest = {
    /** A unique identifier for the DataIntegration. */
    identifier: string;
    body?: DataIntegrationsRequestUpdateDataIntegration;
  };

  export class UpdateDataIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceError", InternalServiceError>
      | Declared<"appIntegrationsInvalidRequestException", AppIntegrationsInvalidRequestException>
      | Declared<"appIntegrationsResourceNotFoundException", AppIntegrationsResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDataIntegrationError> = [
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
