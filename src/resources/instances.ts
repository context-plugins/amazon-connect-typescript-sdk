import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createInstanceResponseSchema,
  type CreateInstanceResponse,
} from "../models/create-instance-response.js";
import {
  describeInstanceResponseSchema,
  type DescribeInstanceResponse,
} from "../models/describe-instance-response.js";
import { instanceRequestSchema, type InstanceRequest } from "../models/instance-request.js";
import {
  internalServiceExceptionSchema,
  type InternalServiceException,
} from "../models/internal-service-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  listInstancesResponseSchema,
  type ListInstancesResponse,
} from "../models/list-instances-response.js";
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

export class Instances {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Instance
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Initiates an
   * Connect Customer instance with all the supported channels enabled. It does not attach any
   * storage, such as Amazon Simple Storage Service (Amazon S3) or Amazon Kinesis. It also does not
   * allow for any configurations on features, such as Contact Lens for Connect Customer. For more
   * information, see Create an Connect Customer instance in the Connect Customer Administrator
   * Guide. Connect Customer enforces a limit on the total number of instances that you can create
   * or delete in 30 days. If you exceed this limit, you will get an error message indicating there
   * has been an excessive number of attempts at creating or deleting instances. You must wait 30
   * days before you can restart creating and deleting instances in your account.
   *
   * @returns Success
   *
   * @throws {@link Instances.CreateInstanceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createInstance(
    request: Instances.CreateInstanceRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateInstanceResponse, Instances.CreateInstanceError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/instance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => instanceRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createInstanceResponseSchema },
        errorFactory: Instances.CreateInstanceError,
      },
      options,
    );
  }

  /**
   * Delete Instance
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Deletes the
   * Connect Customer instance. For more information, see Delete your Connect Customer instance in
   * the Connect Customer Administrator Guide. Connect Customer enforces a limit on the total number
   * of instances that you can create or delete in 30 days. If you exceed this limit, you will get
   * an error message indicating there has been an excessive number of attempts at creating or
   * deleting instances. You must wait 30 days before you can restart creating and deleting
   * instances in your account.
   *
   * @returns Success
   *
   * @throws {@link Instances.DeleteInstanceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteInstance(
    request: Instances.DeleteInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Instances.DeleteInstanceError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/instance/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Instances.DeleteInstanceError,
      },
      options,
    );
  }

  /**
   * Describe Instance
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Returns the
   * current state of the specified instance identifier. It tracks the instance while it is being
   * created and returns an error status, if applicable. If an instance is not created successfully,
   * the instance status reason field returns details relevant to the reason. The instance in a
   * failed state is returned only for 24 hours after the CreateInstance API was invoked.
   *
   * @returns Success
   *
   * @throws {@link Instances.DescribeInstanceError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeInstance(
    request: Instances.DescribeInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeInstanceResponse, Instances.DescribeInstanceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/instance/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeInstanceResponseSchema },
        errorFactory: Instances.DescribeInstanceError,
      },
      options,
    );
  }

  /**
   * List Instances
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Return a list of
   * instances which are in active state, creation-in-progress state, and failed state. Instances
   * that aren't successfully created (they are in a failed state) are returned only for 24 hours
   * after the CreateInstance API was invoked.
   *
   * @returns Success
   *
   * @throws {@link Instances.ListInstancesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listInstances(
    request: Instances.ListInstancesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListInstancesResponse, Instances.ListInstancesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/instance"),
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
        success: { kind: "json", schema: listInstancesResponseSchema },
        errorFactory: Instances.ListInstancesError,
      },
      options,
    );
  }
}

export namespace Instances {
  export type CreateInstanceRequest = {
    body?: InstanceRequest;
  };

  export class CreateInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateInstanceError> = [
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
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeleteInstanceRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * A unique, case-sensitive identifier that you provide to ensure the idempotency of the
     * request. If not provided, the Amazon Web Services SDK populates this field. For more
     * information about idempotency, see Making retries safe with idempotent APIs.
     */
    clientToken?: string;
  };

  export class DeleteInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteInstanceError> = [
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
    ];
  }

  export type DescribeInstanceRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
  };

  export class DescribeInstanceError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeInstanceError> = [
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
    ];
  }

  export type ListInstancesRequest = {
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListInstancesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInstancesError> = [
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
    ];
  }
}
