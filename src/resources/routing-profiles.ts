import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createRoutingProfileResponseSchema,
  type CreateRoutingProfileResponse,
} from "../models/create-routing-profile-response.js";
import {
  describeRoutingProfileResponseSchema,
  type DescribeRoutingProfileResponse,
} from "../models/describe-routing-profile-response.js";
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
  listRoutingProfilesResponseSchema,
  type ListRoutingProfilesResponse,
} from "../models/list-routing-profiles-response.js";
import {
  resourceInUseExceptionSchema,
  type ResourceInUseException,
} from "../models/resource-in-use-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  routingProfilesRequestSchema,
  type RoutingProfilesRequest,
} from "../models/routing-profiles-request.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  usersRoutingProfileRequestSchema,
  type UsersRoutingProfileRequest,
} from "../models/users-routing-profile-request.js";
import type { Servers } from "../servers.js";

export class RoutingProfiles {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Routing Profile
   *
   * @remarks
   * Creates a new routing profile.
   *
   * @returns Success
   *
   * @throws {@link RoutingProfiles.CreateRoutingProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRoutingProfile(
    request: RoutingProfiles.CreateRoutingProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateRoutingProfileResponse, RoutingProfiles.CreateRoutingProfileError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/routing-profiles/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => routingProfilesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createRoutingProfileResponseSchema },
        errorFactory: RoutingProfiles.CreateRoutingProfileError,
      },
      options,
    );
  }

  /**
   * Delete Routing Profile
   *
   * @remarks
   * Deletes a routing profile.
   *
   * @returns Success
   *
   * @throws {@link RoutingProfiles.DeleteRoutingProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRoutingProfile(
    request: RoutingProfiles.DeleteRoutingProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<string, RoutingProfiles.DeleteRoutingProfileError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/routing-profiles/{InstanceId}/{RoutingProfileId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "RoutingProfileId", value: request.routingProfileId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: RoutingProfiles.DeleteRoutingProfileError,
      },
      options,
    );
  }

  /**
   * Describe Routing Profile
   *
   * @remarks
   * Describes the specified routing profile. DescribeRoutingProfile does not populate
   * AssociatedQueueIds in its response. The example Response Syntax shown on this page is
   * incorrect; we are working to update it. SearchRoutingProfiles does include AssociatedQueueIds.
   *
   * @returns Success
   *
   * @throws {@link RoutingProfiles.DescribeRoutingProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeRoutingProfile(
    request: RoutingProfiles.DescribeRoutingProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeRoutingProfileResponse, RoutingProfiles.DescribeRoutingProfileError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/routing-profiles/{InstanceId}/{RoutingProfileId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "RoutingProfileId", value: request.routingProfileId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeRoutingProfileResponseSchema },
        errorFactory: RoutingProfiles.DescribeRoutingProfileError,
      },
      options,
    );
  }

  /**
   * List Routing Profiles
   *
   * @remarks
   * Provides summary information about the routing profiles for the specified Connect Customer
   * instance. For more information about routing profiles, see Routing Profiles and Create a
   * Routing Profile in the Connect Customer Administrator Guide.
   *
   * @returns Success
   *
   * @throws {@link RoutingProfiles.ListRoutingProfiles2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRoutingProfiles2(
    request: RoutingProfiles.ListRoutingProfiles2Request,
    options?: RequestOptions,
  ): ApiPromise<ListRoutingProfilesResponse, RoutingProfiles.ListRoutingProfiles2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/routing-profiles-summary/{InstanceId}"),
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
        success: { kind: "json", schema: listRoutingProfilesResponseSchema },
        errorFactory: RoutingProfiles.ListRoutingProfiles2Error,
      },
      options,
    );
  }

  /**
   * Update User Routing Profile
   *
   * @remarks
   * Assigns the specified routing profile to the specified user.
   *
   * @returns Success
   *
   * @throws {@link RoutingProfiles.UpdateUserRoutingProfileError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateUserRoutingProfile(
    request: RoutingProfiles.UpdateUserRoutingProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<string, RoutingProfiles.UpdateUserRoutingProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/users/{InstanceId}/{UserId}/routing-profile"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "UserId", value: request.userId, schema: s.string() },
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => usersRoutingProfileRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: RoutingProfiles.UpdateUserRoutingProfileError,
      },
      options,
    );
  }
}

export namespace RoutingProfiles {
  export type CreateRoutingProfileRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: RoutingProfilesRequest;
  };

  export class CreateRoutingProfileError extends ApiError {
    declare readonly payload:
      | Declared<"duplicateResourceException", DuplicateResourceException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRoutingProfileError> = [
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

  export type DeleteRoutingProfileRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the routing profile. */
    routingProfileId: string;
  };

  export class DeleteRoutingProfileError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceInUseException", ResourceInUseException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRoutingProfileError> = [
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
        on: 409,
        kind: "resourceInUseException",
        decode: { kind: "json", schema: resourceInUseExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DescribeRoutingProfileRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the routing profile. */
    routingProfileId: string;
  };

  export class DescribeRoutingProfileError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRoutingProfileError> = [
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

  export type ListRoutingProfiles2Request = {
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

  export class ListRoutingProfiles2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRoutingProfiles2Error> = [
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

  export type UpdateUserRoutingProfileRequest = {
    /** The identifier of the user account. */
    userId: string;
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: UsersRoutingProfileRequest;
  };

  export class UpdateUserRoutingProfileError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateUserRoutingProfileError> = [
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
