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
  createTrafficDistributionGroupResponseSchema,
  type CreateTrafficDistributionGroupResponse,
} from "../models/create-traffic-distribution-group-response.js";
import {
  describeTrafficDistributionGroupResponseSchema,
  type DescribeTrafficDistributionGroupResponse,
} from "../models/describe-traffic-distribution-group-response.js";
import {
  internalServiceExceptionSchema,
  type InternalServiceException,
} from "../models/internal-service-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  listTrafficDistributionGroupsResponseSchema,
  type ListTrafficDistributionGroupsResponse,
} from "../models/list-traffic-distribution-groups-response.js";
import {
  resourceConflictExceptionSchema,
  type ResourceConflictException,
} from "../models/resource-conflict-exception.js";
import {
  resourceInUseExceptionSchema,
  type ResourceInUseException,
} from "../models/resource-in-use-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  trafficDistributionGroupRequestSchema,
  type TrafficDistributionGroupRequest,
} from "../models/traffic-distribution-group-request.js";
import type { Servers } from "../servers.js";

export class TrafficDistributionGroupApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Traffic Distribution Group
   *
   * @remarks
   * Creates a traffic distribution group given an Connect Customer instance that has been
   * replicated. The SignInConfig distribution is available only on a default
   * TrafficDistributionGroup (see the IsDefault parameter in the TrafficDistributionGroup data
   * type). If you call UpdateTrafficDistribution with a modified SignInConfig and a non-default
   * TrafficDistributionGroup, an InvalidRequestException is returned. For more information about
   * creating traffic distribution groups, see Set up traffic distribution groups in the Connect
   * Customer Administrator Guide.
   *
   * @returns Success
   *
   * @throws {@link TrafficDistributionGroupApi.CreateTrafficDistributionGroupError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTrafficDistributionGroup(
    request: TrafficDistributionGroupApi.CreateTrafficDistributionGroupRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    CreateTrafficDistributionGroupResponse,
    TrafficDistributionGroupApi.CreateTrafficDistributionGroupError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/traffic-distribution-group"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => trafficDistributionGroupRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createTrafficDistributionGroupResponseSchema },
        errorFactory: TrafficDistributionGroupApi.CreateTrafficDistributionGroupError,
      },
      options,
    );
  }

  /**
   * Delete Traffic Distribution Group
   *
   * @remarks
   * Deletes a traffic distribution group. This API can be called only in the Region where the
   * traffic distribution group is created. For more information about deleting traffic distribution
   * groups, see Delete traffic distribution groups in the Connect Customer Administrator Guide.
   *
   * @returns Success
   *
   * @throws {@link TrafficDistributionGroupApi.DeleteTrafficDistributionGroupError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTrafficDistributionGroup(
    request: TrafficDistributionGroupApi.DeleteTrafficDistributionGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, TrafficDistributionGroupApi.DeleteTrafficDistributionGroupError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/traffic-distribution-group/{TrafficDistributionGroupId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          {
            name: "TrafficDistributionGroupId",
            value: request.trafficDistributionGroupId,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: TrafficDistributionGroupApi.DeleteTrafficDistributionGroupError,
      },
      options,
    );
  }

  /**
   * Describe Traffic Distribution Group
   *
   * @remarks
   * Gets details and status of a traffic distribution group.
   *
   * @returns Success
   *
   * @throws {@link TrafficDistributionGroupApi.DescribeTrafficDistributionGroupError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTrafficDistributionGroup(
    request: TrafficDistributionGroupApi.DescribeTrafficDistributionGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DescribeTrafficDistributionGroupResponse,
    TrafficDistributionGroupApi.DescribeTrafficDistributionGroupError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/traffic-distribution-group/{TrafficDistributionGroupId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          {
            name: "TrafficDistributionGroupId",
            value: request.trafficDistributionGroupId,
            schema: s.string(),
          },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeTrafficDistributionGroupResponseSchema },
        errorFactory: TrafficDistributionGroupApi.DescribeTrafficDistributionGroupError,
      },
      options,
    );
  }

  /**
   * List Traffic Distribution Groups
   *
   * @remarks
   * Lists traffic distribution groups.
   *
   * @returns Success
   *
   * @throws {@link TrafficDistributionGroupApi.ListTrafficDistributionGroups2Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTrafficDistributionGroups2(
    request: TrafficDistributionGroupApi.ListTrafficDistributionGroups2Request = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListTrafficDistributionGroupsResponse,
    TrafficDistributionGroupApi.ListTrafficDistributionGroups2Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/traffic-distribution-groups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "instanceId", value: request.instanceId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listTrafficDistributionGroupsResponseSchema },
        errorFactory: TrafficDistributionGroupApi.ListTrafficDistributionGroups2Error,
      },
      options,
    );
  }
}

export namespace TrafficDistributionGroupApi {
  export type CreateTrafficDistributionGroupRequest = {
    body?: TrafficDistributionGroupRequest;
  };

  export class CreateTrafficDistributionGroupError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTrafficDistributionGroupError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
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
        on: 409,
        kind: "resourceConflictException",
        decode: { kind: "json", schema: resourceConflictExceptionSchema },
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

  export type DeleteTrafficDistributionGroupRequest = {
    /**
     * The identifier of the traffic distribution group. This can be the ID or the ARN of the
     * traffic distribution group.
     */
    trafficDistributionGroupId: string;
  };

  export class DeleteTrafficDistributionGroupError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceInUseException", ResourceInUseException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTrafficDistributionGroupError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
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
        on: 409,
        kind: "resourceInUseException",
        decode: { kind: "json", schema: resourceInUseExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DescribeTrafficDistributionGroupRequest = {
    /**
     * The identifier of the traffic distribution group. This can be the ID or the ARN if the API is
     * being called in the Region where the traffic distribution group was created. The ARN must be
     * provided if the call is from the replicated Region.
     */
    trafficDistributionGroupId: string;
  };

  export class DescribeTrafficDistributionGroupError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTrafficDistributionGroupError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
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

  export type ListTrafficDistributionGroups2Request = {
    /** The maximum number of results to return per page. */
    maxResults?: number;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId?: string;
  };

  export class ListTrafficDistributionGroups2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTrafficDistributionGroups2Error> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }
}
