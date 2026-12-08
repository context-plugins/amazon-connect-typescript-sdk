import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createIntegrationAssociationResponseSchema,
  type CreateIntegrationAssociationResponse,
} from "../models/create-integration-association-response.js";
import {
  duplicateResourceExceptionSchema,
  type DuplicateResourceException,
} from "../models/duplicate-resource-exception.js";
import {
  instanceIntegrationAssociationsRequestSchema,
  type InstanceIntegrationAssociationsRequest,
} from "../models/instance-integration-associations-request.js";
import {
  integrationTypeListIntegrationAssociationsSchema,
  type IntegrationTypeListIntegrationAssociations,
} from "../models/integration-type-list-integration-associations.js";
import {
  internalServiceExceptionSchema,
  type InternalServiceException,
} from "../models/internal-service-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  listIntegrationAssociationsResponseSchema,
  type ListIntegrationAssociationsResponse,
} from "../models/list-integration-associations-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class IntegrationAssociations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Integration Association
   *
   * @remarks
   * Creates an Amazon Web Services resource association with an Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link IntegrationAssociations.CreateIntegrationAssociationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createIntegrationAssociation(
    request: IntegrationAssociations.CreateIntegrationAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CreateIntegrationAssociationResponse,
    IntegrationAssociations.CreateIntegrationAssociationError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/integration-associations"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => instanceIntegrationAssociationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createIntegrationAssociationResponseSchema },
        errorFactory: IntegrationAssociations.CreateIntegrationAssociationError,
      },
      options,
    );
  }

  /**
   * Delete Integration Association
   *
   * @remarks
   * Deletes an Amazon Web Services resource association from an Connect Customer instance. The
   * association must not have any use cases associated with it.
   *
   * @returns Success
   *
   * @throws {@link IntegrationAssociations.DeleteIntegrationAssociationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteIntegrationAssociation(
    request: IntegrationAssociations.DeleteIntegrationAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<string, IntegrationAssociations.DeleteIntegrationAssociationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/instance/{InstanceId}/integration-associations/{IntegrationAssociationId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "IntegrationAssociationId", value: request.integrationAssociationId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: IntegrationAssociations.DeleteIntegrationAssociationError,
      },
      options,
    );
  }

  /**
   * List Integration Associations
   *
   * @remarks
   * Provides summary information about the Amazon Web Services resource associations for the
   * specified Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link IntegrationAssociations.ListIntegrationAssociationsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listIntegrationAssociations(
    request: IntegrationAssociations.ListIntegrationAssociationsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListIntegrationAssociationsResponse,
    IntegrationAssociations.ListIntegrationAssociationsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/integration-associations"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          {
            name: "integrationType",
            value: request.integrationType,
            schema: s.optional(s.lazy(() => integrationTypeListIntegrationAssociationsSchema)),
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "integrationArn", value: request.integrationArn, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listIntegrationAssociationsResponseSchema },
        errorFactory: IntegrationAssociations.ListIntegrationAssociationsError,
      },
      options,
    );
  }
}

export namespace IntegrationAssociations {
  export type CreateIntegrationAssociationRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: InstanceIntegrationAssociationsRequest;
  };

  export class CreateIntegrationAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"duplicateResourceException", DuplicateResourceException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateIntegrationAssociationError> = [
      {
        on: 409,
        kind: "duplicateResourceException",
        decode: { kind: "json", schema: duplicateResourceExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeleteIntegrationAssociationRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier for the integration association. */
    integrationAssociationId: string;
  };

  export class DeleteIntegrationAssociationError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIntegrationAssociationError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListIntegrationAssociationsRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The integration type. */
    integrationType?: IntegrationTypeListIntegrationAssociations;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
    /** The Amazon Resource Name (ARN) of the integration. */
    integrationArn?: string;
  };

  export class ListIntegrationAssociationsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIntegrationAssociationsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }
}
