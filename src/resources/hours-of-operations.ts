import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createHoursOfOperationResponseSchema,
  type CreateHoursOfOperationResponse,
} from "../models/create-hours-of-operation-response.js";
import {
  describeHoursOfOperationResponseSchema,
  type DescribeHoursOfOperationResponse,
} from "../models/describe-hours-of-operation-response.js";
import {
  duplicateResourceExceptionSchema,
  type DuplicateResourceException,
} from "../models/duplicate-resource-exception.js";
import {
  hoursOfOperationsRequestUpdateHoursOfOperationSchema,
  type HoursOfOperationsRequestUpdateHoursOfOperation,
} from "../models/hours-of-operations-request-update-hours-of-operation.js";
import {
  hoursOfOperationsRequestSchema,
  type HoursOfOperationsRequest,
} from "../models/hours-of-operations-request.js";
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
  listHoursOfOperationsResponseSchema,
  type ListHoursOfOperationsResponse,
} from "../models/list-hours-of-operations-response.js";
import {
  queuesHoursOfOperationRequestSchema,
  type QueuesHoursOfOperationRequest,
} from "../models/queues-hours-of-operation-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class HoursOfOperations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Hours Of Operation
   *
   * @remarks
   * Creates hours of operation.
   *
   * @returns Success
   *
   * @throws {@link HoursOfOperations.CreateHoursOfOperationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createHoursOfOperation(
    request: HoursOfOperations.CreateHoursOfOperationRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateHoursOfOperationResponse, HoursOfOperations.CreateHoursOfOperationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/hours-of-operations/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => hoursOfOperationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createHoursOfOperationResponseSchema },
        errorFactory: HoursOfOperations.CreateHoursOfOperationError,
      },
      options,
    );
  }

  /**
   * Delete Hours Of Operation
   *
   * @remarks
   * Deletes an hours of operation.
   *
   * @returns Success
   *
   * @throws {@link HoursOfOperations.DeleteHoursOfOperationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteHoursOfOperation(
    request: HoursOfOperations.DeleteHoursOfOperationRequest,
    options?: RequestOptions,
  ): ApiPromise<string, HoursOfOperations.DeleteHoursOfOperationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/hours-of-operations/{InstanceId}/{HoursOfOperationId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "HoursOfOperationId", value: request.hoursOfOperationId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: HoursOfOperations.DeleteHoursOfOperationError,
      },
      options,
    );
  }

  /**
   * Describe Hours Of Operation
   *
   * @remarks
   * Describes the hours of operation.
   *
   * @returns Success
   *
   * @throws {@link HoursOfOperations.DescribeHoursOfOperationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeHoursOfOperation(
    request: HoursOfOperations.DescribeHoursOfOperationRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeHoursOfOperationResponse, HoursOfOperations.DescribeHoursOfOperationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/hours-of-operations/{InstanceId}/{HoursOfOperationId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "HoursOfOperationId", value: request.hoursOfOperationId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeHoursOfOperationResponseSchema },
        errorFactory: HoursOfOperations.DescribeHoursOfOperationError,
      },
      options,
    );
  }

  /**
   * List Hours Of Operations
   *
   * @remarks
   * Provides information about the hours of operation for the specified Connect Customer instance.
   * For more information about hours of operation, see Set the Hours of Operation for a Queue in
   * the Connect Customer Administrator Guide.
   *
   * @returns Success
   *
   * @throws {@link HoursOfOperations.ListHoursOfOperationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listHoursOfOperations(
    request: HoursOfOperations.ListHoursOfOperationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListHoursOfOperationsResponse, HoursOfOperations.ListHoursOfOperationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/hours-of-operations-summary/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listHoursOfOperationsResponseSchema },
        errorFactory: HoursOfOperations.ListHoursOfOperationsError,
      },
      options,
    );
  }

  /**
   * Update Hours Of Operation
   *
   * @remarks
   * Updates the hours of operation.
   *
   * @returns Success
   *
   * @throws {@link HoursOfOperations.UpdateHoursOfOperationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateHoursOfOperation(
    request: HoursOfOperations.UpdateHoursOfOperationRequest,
    options?: RequestOptions,
  ): ApiPromise<string, HoursOfOperations.UpdateHoursOfOperationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/hours-of-operations/{InstanceId}/{HoursOfOperationId}"),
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
          schema: s.optional(s.lazy(() => hoursOfOperationsRequestUpdateHoursOfOperationSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: HoursOfOperations.UpdateHoursOfOperationError,
      },
      options,
    );
  }

  /**
   * Update Queue Hours Of Operation
   *
   * @remarks
   * Updates the hours of operation for the specified queue.
   *
   * @returns Success
   *
   * @throws {@link HoursOfOperations.UpdateQueueHoursOfOperationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateQueueHoursOfOperation(
    request: HoursOfOperations.UpdateQueueHoursOfOperationRequest,
    options?: RequestOptions,
  ): ApiPromise<string, HoursOfOperations.UpdateQueueHoursOfOperationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/queues/{InstanceId}/{QueueId}/hours-of-operation"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "QueueId", value: request.queueId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => queuesHoursOfOperationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: HoursOfOperations.UpdateQueueHoursOfOperationError,
      },
      options,
    );
  }
}

export namespace HoursOfOperations {
  export type CreateHoursOfOperationRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: HoursOfOperationsRequest;
  };

  export class CreateHoursOfOperationError extends ApiError {
    declare readonly payload:
      | Declared<"duplicateResourceException", DuplicateResourceException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateHoursOfOperationError> = [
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
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
    ];
  }

  export type DeleteHoursOfOperationRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier for the hours of operation. */
    hoursOfOperationId: string;
  };

  export class DeleteHoursOfOperationError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteHoursOfOperationError> = [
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

  export type DescribeHoursOfOperationRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier for the hours of operation. */
    hoursOfOperationId: string;
  };

  export class DescribeHoursOfOperationError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeHoursOfOperationError> = [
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

  export type ListHoursOfOperationsRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. The default MaxResult size is 100. */
    maxResults?: number;
  };

  export class ListHoursOfOperationsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListHoursOfOperationsError> = [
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

  export type UpdateHoursOfOperationRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the hours of operation. */
    hoursOfOperationId: string;
    body?: HoursOfOperationsRequestUpdateHoursOfOperation;
  };

  export class UpdateHoursOfOperationError extends ApiError {
    declare readonly payload:
      | Declared<"duplicateResourceException", DuplicateResourceException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateHoursOfOperationError> = [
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
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateQueueHoursOfOperationRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier for the queue. */
    queueId: string;
    body?: QueuesHoursOfOperationRequest;
  };

  export class UpdateQueueHoursOfOperationError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateQueueHoursOfOperationError> = [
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
