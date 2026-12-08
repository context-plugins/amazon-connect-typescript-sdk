import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  conditionalOperationFailedExceptionSchema,
  type ConditionalOperationFailedException,
} from "../models/conditional-operation-failed-exception.js";
import {
  createHoursOfOperationOverrideResponseSchema,
  type CreateHoursOfOperationOverrideResponse,
} from "../models/create-hours-of-operation-override-response.js";
import {
  describeHoursOfOperationOverrideResponseSchema,
  type DescribeHoursOfOperationOverrideResponse,
} from "../models/describe-hours-of-operation-override-response.js";
import {
  duplicateResourceExceptionSchema,
  type DuplicateResourceException,
} from "../models/duplicate-resource-exception.js";
import {
  hoursOfOperationsOverridesHoursOfOperationOverrideIdRequestSchema,
  type HoursOfOperationsOverridesHoursOfOperationOverrideIdRequest,
} from "../models/hours-of-operations-overrides-hours-of-operation-override-id-request.js";
import {
  hoursOfOperationsOverridesRequestSchema,
  type HoursOfOperationsOverridesRequest,
} from "../models/hours-of-operations-overrides-request.js";
import {
  internalServiceExceptionSchema,
  type InternalServiceException,
} from "../models/internal-service-exception.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import {
  listHoursOfOperationOverridesResponseSchema,
  type ListHoursOfOperationOverridesResponse,
} from "../models/list-hours-of-operation-overrides-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class Overrides {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Hours Of Operation Override
   *
   * @remarks
   * Creates an hours of operation override in an Connect Customer hours of operation resource.
   *
   * @returns Success
   *
   * @throws {@link Overrides.CreateHoursOfOperationOverrideError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createHoursOfOperationOverride(
    request: Overrides.CreateHoursOfOperationOverrideRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateHoursOfOperationOverrideResponse, Overrides.CreateHoursOfOperationOverrideError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/hours-of-operations/{InstanceId}/{HoursOfOperationId}/overrides",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "HoursOfOperationId", value: request.hoursOfOperationId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => hoursOfOperationsOverridesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createHoursOfOperationOverrideResponseSchema },
        errorFactory: Overrides.CreateHoursOfOperationOverrideError,
      },
      options,
    );
  }

  /**
   * Delete Hours Of Operation Override
   *
   * @remarks
   * Deletes an hours of operation override in an Connect Customer hours of operation resource.
   *
   * @returns Success
   *
   * @throws {@link Overrides.DeleteHoursOfOperationOverrideError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteHoursOfOperationOverride(
    request: Overrides.DeleteHoursOfOperationOverrideRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Overrides.DeleteHoursOfOperationOverrideError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/hours-of-operations/{InstanceId}/{HoursOfOperationId}/overrides/{HoursOfOperationOverrideId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "HoursOfOperationId", value: request.hoursOfOperationId, schema: s.string() },
          {
            name: "HoursOfOperationOverrideId",
            value: request.hoursOfOperationOverrideId,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Overrides.DeleteHoursOfOperationOverrideError,
      },
      options,
    );
  }

  /**
   * Describe Hours Of Operation Override
   *
   * @remarks
   * Describes the hours of operation override.
   *
   * @returns Success
   *
   * @throws {@link Overrides.DescribeHoursOfOperationOverrideError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeHoursOfOperationOverride(
    request: Overrides.DescribeHoursOfOperationOverrideRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeHoursOfOperationOverrideResponse, Overrides.DescribeHoursOfOperationOverrideError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/hours-of-operations/{InstanceId}/{HoursOfOperationId}/overrides/{HoursOfOperationOverrideId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "HoursOfOperationId", value: request.hoursOfOperationId, schema: s.string() },
          {
            name: "HoursOfOperationOverrideId",
            value: request.hoursOfOperationOverrideId,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeHoursOfOperationOverrideResponseSchema },
        errorFactory: Overrides.DescribeHoursOfOperationOverrideError,
      },
      options,
    );
  }

  /**
   * List Hours Of Operation Overrides
   *
   * @remarks
   * List the hours of operation overrides.
   *
   * @returns Success
   *
   * @throws {@link Overrides.ListHoursOfOperationOverridesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listHoursOfOperationOverrides(
    request: Overrides.ListHoursOfOperationOverridesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListHoursOfOperationOverridesResponse, Overrides.ListHoursOfOperationOverridesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/hours-of-operations/{InstanceId}/{HoursOfOperationId}/overrides",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "HoursOfOperationId", value: request.hoursOfOperationId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listHoursOfOperationOverridesResponseSchema },
        errorFactory: Overrides.ListHoursOfOperationOverridesError,
      },
      options,
    );
  }

  /**
   * Update Hours Of Operation Override
   *
   * @remarks
   * Update the hours of operation override.
   *
   * @returns Success
   *
   * @throws {@link Overrides.UpdateHoursOfOperationOverrideError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateHoursOfOperationOverride(
    request: Overrides.UpdateHoursOfOperationOverrideRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Overrides.UpdateHoursOfOperationOverrideError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/hours-of-operations/{InstanceId}/{HoursOfOperationId}/overrides/{HoursOfOperationOverrideId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "HoursOfOperationId", value: request.hoursOfOperationId, schema: s.string() },
          {
            name: "HoursOfOperationOverrideId",
            value: request.hoursOfOperationOverrideId,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => hoursOfOperationsOverridesHoursOfOperationOverrideIdRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Overrides.UpdateHoursOfOperationOverrideError,
      },
      options,
    );
  }
}

export namespace Overrides {
  export type CreateHoursOfOperationOverrideRequest = {
    /** The identifier of the Connect Customer instance. */
    instanceId: string;
    /** The identifier for the hours of operation */
    hoursOfOperationId: string;
    body?: HoursOfOperationsOverridesRequest;
  };

  export class CreateHoursOfOperationOverrideError extends ApiError {
    declare readonly payload:
      | Declared<"duplicateResourceException", DuplicateResourceException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateHoursOfOperationOverrideError> = [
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
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type DeleteHoursOfOperationOverrideRequest = {
    /** The identifier of the Connect Customer instance. */
    instanceId: string;
    /** The identifier for the hours of operation. */
    hoursOfOperationId: string;
    /** The identifier for the hours of operation override. */
    hoursOfOperationOverrideId: string;
  };

  export class DeleteHoursOfOperationOverrideError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteHoursOfOperationOverrideError> = [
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

  export type DescribeHoursOfOperationOverrideRequest = {
    /** The identifier of the Connect Customer instance. */
    instanceId: string;
    /** The identifier for the hours of operation. */
    hoursOfOperationId: string;
    /** The identifier for the hours of operation override. */
    hoursOfOperationOverrideId: string;
  };

  export class DescribeHoursOfOperationOverrideError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeHoursOfOperationOverrideError> = [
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

  export type ListHoursOfOperationOverridesRequest = {
    /** The identifier of the Connect Customer instance. */
    instanceId: string;
    /** The identifier for the hours of operation. */
    hoursOfOperationId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListHoursOfOperationOverridesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListHoursOfOperationOverridesError> = [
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

  export type UpdateHoursOfOperationOverrideRequest = {
    /** The identifier of the Connect Customer instance. */
    instanceId: string;
    /** The identifier for the hours of operation. */
    hoursOfOperationId: string;
    /** The identifier for the hours of operation override. */
    hoursOfOperationOverrideId: string;
    body?: HoursOfOperationsOverridesHoursOfOperationOverrideIdRequest;
  };

  export class UpdateHoursOfOperationOverrideError extends ApiError {
    declare readonly payload:
      | Declared<"conditionalOperationFailedException", ConditionalOperationFailedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateHoursOfOperationOverrideError> = [
      {
        on: 409,
        kind: "conditionalOperationFailedException",
        decode: { kind: "json", schema: conditionalOperationFailedExceptionSchema },
      },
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
}
