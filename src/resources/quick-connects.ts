import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createQuickConnectResponseSchema,
  type CreateQuickConnectResponse,
} from "../models/create-quick-connect-response.js";
import {
  describeQuickConnectResponseSchema,
  type DescribeQuickConnectResponse,
} from "../models/describe-quick-connect-response.js";
import {
  duplicateResourceExceptionSchema,
  type DuplicateResourceException,
} from "../models/duplicate-resource-exception.js";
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
  listQueueQuickConnectsResponseSchema,
  type ListQueueQuickConnectsResponse,
} from "../models/list-queue-quick-connects-response.js";
import {
  listQuickConnectsResponseSchema,
  type ListQuickConnectsResponse,
} from "../models/list-quick-connects-response.js";
import {
  quickConnectTypeListQuickConnectsSchema,
  type QuickConnectTypeListQuickConnects,
} from "../models/quick-connect-type-list-quick-connects.js";
import { quickConnectsRequestSchema, type QuickConnectsRequest } from "../models/quick-connects-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class QuickConnects {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Quick Connect
   *
   * @remarks
   * Creates a quick connect for the specified Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link QuickConnects.CreateQuickConnectError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createQuickConnect(
    request: QuickConnects.CreateQuickConnectRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateQuickConnectResponse, QuickConnects.CreateQuickConnectError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/quick-connects/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => quickConnectsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createQuickConnectResponseSchema },
        errorFactory: QuickConnects.CreateQuickConnectError,
      },
      options,
    );
  }

  /**
   * Delete Quick Connect
   *
   * @remarks
   * Deletes a quick connect. After calling DeleteUser, it's important to call DeleteQuickConnect to
   * delete any records related to the deleted users. This will help you: Avoid dangling resources
   * that impact your service quotas. Remove deleted users so they don't appear to agents as
   * transfer options. Avoid the disruption of other Connect Customer processes, such as instance
   * replication and syncing if you're using Connect Customer Global Resiliency.
   *
   * @returns Success
   *
   * @throws {@link QuickConnects.DeleteQuickConnectError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteQuickConnect(
    request: QuickConnects.DeleteQuickConnectRequest,
    options?: RequestOptions,
  ): ApiPromise<string, QuickConnects.DeleteQuickConnectError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/quick-connects/{InstanceId}/{QuickConnectId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "QuickConnectId", value: request.quickConnectId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: QuickConnects.DeleteQuickConnectError,
      },
      options,
    );
  }

  /**
   * Describe Quick Connect
   *
   * @remarks
   * Describes the quick connect.
   *
   * @returns Success
   *
   * @throws {@link QuickConnects.DescribeQuickConnectError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeQuickConnect(
    request: QuickConnects.DescribeQuickConnectRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeQuickConnectResponse, QuickConnects.DescribeQuickConnectError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/quick-connects/{InstanceId}/{QuickConnectId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "QuickConnectId", value: request.quickConnectId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeQuickConnectResponseSchema },
        errorFactory: QuickConnects.DescribeQuickConnectError,
      },
      options,
    );
  }

  /**
   * List Queue Quick Connects
   *
   * @remarks
   * Lists the quick connects associated with a queue.
   *
   * @returns Success
   *
   * @throws {@link QuickConnects.ListQueueQuickConnectsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listQueueQuickConnects(
    request: QuickConnects.ListQueueQuickConnectsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListQueueQuickConnectsResponse, QuickConnects.ListQueueQuickConnectsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/queues/{InstanceId}/{QueueId}/quick-connects"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "QueueId", value: request.queueId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listQueueQuickConnectsResponseSchema },
        errorFactory: QuickConnects.ListQueueQuickConnectsError,
      },
      options,
    );
  }

  /**
   * List Quick Connects
   *
   * @remarks
   * Provides information about the quick connects for the specified Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link QuickConnects.ListQuickConnectsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listQuickConnects(
    request: QuickConnects.ListQuickConnectsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListQuickConnectsResponse, QuickConnects.ListQuickConnectsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/quick-connects/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          {
            name: "QuickConnectTypes",
            value: request.quickConnectTypes,
            schema: s.optional(s.array(s.lazy(() => quickConnectTypeListQuickConnectsSchema))),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listQuickConnectsResponseSchema },
        errorFactory: QuickConnects.ListQuickConnectsError,
      },
      options,
    );
  }
}

export namespace QuickConnects {
  export type CreateQuickConnectRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: QuickConnectsRequest;
  };

  export class CreateQuickConnectError extends ApiError {
    declare readonly payload:
      | Declared<"duplicateResourceException", DuplicateResourceException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateQuickConnectError> = [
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

  export type DeleteQuickConnectRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier for the quick connect. */
    quickConnectId: string;
  };

  export class DeleteQuickConnectError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteQuickConnectError> = [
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

  export type DescribeQuickConnectRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier for the quick connect. */
    quickConnectId: string;
  };

  export class DescribeQuickConnectError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeQuickConnectError> = [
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

  export type ListQueueQuickConnectsRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier for the queue. */
    queueId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. The default MaxResult size is 100. */
    maxResults?: number;
  };

  export class ListQueueQuickConnectsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListQueueQuickConnectsError> = [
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

  export type ListQuickConnectsRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance. Both Instance ID and Instance ARN are supported input
     * formats.
     */
    instanceId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. The default MaxResult size is 100. */
    maxResults?: number;
    /**
     * The type of quick connect. In the Connect Customer admin website, when you create a quick
     * connect, you are prompted to assign one of the following types: Agent (USER), External
     * (PHONE_NUMBER), or Queue (QUEUE).
     */
    quickConnectTypes?: QuickConnectTypeListQuickConnects[];
  };

  export class ListQuickConnectsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListQuickConnectsError> = [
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
