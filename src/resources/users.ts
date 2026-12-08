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
import { createUserResponseSchema, type CreateUserResponse } from "../models/create-user-response.js";
import { describeUserResponseSchema, type DescribeUserResponse } from "../models/describe-user-response.js";
import {
  duplicateResourceExceptionSchema,
  type DuplicateResourceException,
} from "../models/duplicate-resource-exception.js";
import {
  getFederationTokenResponseSchema,
  type GetFederationTokenResponse,
} from "../models/get-federation-token-response.js";
import {
  internalServiceExceptionSchema,
  type InternalServiceException,
} from "../models/internal-service-exception.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import {
  listTrafficDistributionGroupUsersResponseSchema,
  type ListTrafficDistributionGroupUsersResponse,
} from "../models/list-traffic-distribution-group-users-response.js";
import { listUsersResponseSchema, type ListUsersResponse } from "../models/list-users-response.js";
import {
  resourceConflictExceptionSchema,
  type ResourceConflictException,
} from "../models/resource-conflict-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  trafficDistributionGroupUserRequestSchema,
  type TrafficDistributionGroupUserRequest,
} from "../models/traffic-distribution-group-user-request.js";
import {
  usersIdentityInfoRequestSchema,
  type UsersIdentityInfoRequest,
} from "../models/users-identity-info-request.js";
import { usersRequestSchema, type UsersRequest } from "../models/users-request.js";
import {
  usersRoutingProfileRequestSchema,
  type UsersRoutingProfileRequest,
} from "../models/users-routing-profile-request.js";
import { usersStatusRequestSchema, type UsersStatusRequest } from "../models/users-status-request.js";
import type { Servers } from "../servers.js";

export class Users {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Traffic Distribution Group User
   *
   * @remarks
   * Associates an agent with a traffic distribution group. This API can be called only in the
   * Region where the traffic distribution group is created.
   *
   * @returns Success
   *
   * @throws {@link Users.AssociateTrafficDistributionGroupUserError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateTrafficDistributionGroupUser(
    request: Users.AssociateTrafficDistributionGroupUserRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Users.AssociateTrafficDistributionGroupUserError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/traffic-distribution-group/{TrafficDistributionGroupId}/user"),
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
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => trafficDistributionGroupUserRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Users.AssociateTrafficDistributionGroupUserError,
      },
      options,
    );
  }

  /**
   * Create User
   *
   * @remarks
   * Creates a user account for the specified Connect Customer instance. Certain UserIdentityInfo
   * parameters are required in some situations. For example, Email, FirstName and LastName are
   * required if you are using Connect Customer or SAML for identity management. Fields in
   * PhoneConfig cannot be set simultaneously with their corresponding channel-specific
   * configuration parameters. Specifically: PhoneConfig.AutoAccept conflicts with AutoAcceptConfigs
   * PhoneConfig.AfterContactWorkTimeLimit conflicts with AfterContactWorkConfigs
   * PhoneConfig.PhoneType and PhoneConfig.PhoneNumber conflict with PhoneNumberConfigs
   * PhoneConfig.PersistentConnection conflicts with PersistentConnectionConfigs We recommend using
   * channel-specific parameters such as AutoAcceptConfigs, AfterContactWorkConfigs,
   * PhoneNumberConfigs, PersistentConnectionConfigs, and VoiceEnhancementConfigs for per-channel
   * configuration. For information about how to create users using the Connect Customer admin
   * website, see Add Users in the Connect Customer Administrator Guide.
   *
   * @returns Success
   *
   * @throws {@link Users.CreateUserError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createUser(
    request: Users.CreateUserRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateUserResponse, Users.CreateUserError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/users/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => usersRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createUserResponseSchema },
        errorFactory: Users.CreateUserError,
      },
      options,
    );
  }

  /**
   * Delete User
   *
   * @remarks
   * Deletes a user account from the specified Connect Customer instance. For information about what
   * happens to a user's data when their account is deleted, see Delete Users from Your Connect
   * Customer Instance in the Connect Customer Administrator Guide. After calling DeleteUser, call
   * DeleteQuickConnect to delete any records related to the deleted users. This will help you:
   * Avoid dangling resources that impact your service quotas. Remove deleted users so they don't
   * appear to agents as transfer options. Avoid the disruption of other Connect Customer processes,
   * such as instance replication and syncing if you're using Connect Customer Global Resiliency.
   *
   * @returns Success
   *
   * @throws {@link Users.DeleteUserError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteUser(
    request: Users.DeleteUserRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Users.DeleteUserError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/users/{InstanceId}/{UserId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "UserId", value: request.userId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Users.DeleteUserError,
      },
      options,
    );
  }

  /**
   * Describe User
   *
   * @remarks
   * Describes the specified user. You can find the instance ID in the Connect Customer console
   * (it’s the final part of the ARN). The console does not display the user IDs. Instead, list the
   * users and note the IDs provided in the output.
   *
   * @returns Success
   *
   * @throws {@link Users.DescribeUserError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeUser(
    request: Users.DescribeUserRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeUserResponse, Users.DescribeUserError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/users/{InstanceId}/{UserId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "UserId", value: request.userId, schema: s.string() },
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeUserResponseSchema },
        errorFactory: Users.DescribeUserError,
      },
      options,
    );
  }

  /**
   * Disassociate Traffic Distribution Group User
   *
   * @remarks
   * Disassociates an agent from a traffic distribution group. This API can be called only in the
   * Region where the traffic distribution group is created.
   *
   * @returns Success
   *
   * @throws {@link Users.DisassociateTrafficDistributionGroupUserError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateTrafficDistributionGroupUser(
    request: Users.DisassociateTrafficDistributionGroupUserRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Users.DisassociateTrafficDistributionGroupUserError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/traffic-distribution-group/{TrafficDistributionGroupId}/user"),
        auth: this.#auth.sigv4,
        pathParams: [
          {
            name: "TrafficDistributionGroupId",
            value: request.trafficDistributionGroupId,
            schema: s.string(),
          },
        ],
        query: [
          { name: "UserId", value: request.userId, schema: s.string() },
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Users.DisassociateTrafficDistributionGroupUserError,
      },
      options,
    );
  }

  /**
   * Get Federation Token
   *
   * @remarks
   * Supports SAML sign-in for Connect Customer. Retrieves a token for federation. The token is for
   * the Connect Customer user which corresponds to the IAM credentials that were used to invoke
   * this action. For more information about how SAML sign-in works in Connect Customer, see
   * Configure SAML with IAM for Connect Customer in the Connect Customer Administrator Guide. This
   * API doesn't support root users. If you try to invoke GetFederationToken with root credentials,
   * an error message similar to the following one appears: Provided identity: Principal: .... User:
   * .... cannot be used for federation with Connect Customer
   *
   * @returns Success
   *
   * @throws {@link Users.GetFederationToken2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getFederationToken2(
    request: Users.GetFederationToken2Request,
    options?: RequestOptions,
  ): ApiPromise<GetFederationTokenResponse, Users.GetFederationToken2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/user/federate/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getFederationTokenResponseSchema },
        errorFactory: Users.GetFederationToken2Error,
      },
      options,
    );
  }

  /**
   * List Traffic Distribution Group Users
   *
   * @remarks
   * Lists traffic distribution group users.
   *
   * @returns Success
   *
   * @throws {@link Users.ListTrafficDistributionGroupUsersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTrafficDistributionGroupUsers(
    request: Users.ListTrafficDistributionGroupUsersRequest,
    options?: RequestOptions,
  ): ApiPromise<ListTrafficDistributionGroupUsersResponse, Users.ListTrafficDistributionGroupUsersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/traffic-distribution-group/{TrafficDistributionGroupId}/user"),
        auth: this.#auth.sigv4,
        pathParams: [
          {
            name: "TrafficDistributionGroupId",
            value: request.trafficDistributionGroupId,
            schema: s.string(),
          },
        ],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listTrafficDistributionGroupUsersResponseSchema },
        errorFactory: Users.ListTrafficDistributionGroupUsersError,
      },
      options,
    );
  }

  /**
   * List Users
   *
   * @remarks
   * Provides summary information about the users for the specified Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link Users.ListUsers2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listUsers2(
    request: Users.ListUsers2Request,
    options?: RequestOptions,
  ): ApiPromise<ListUsersResponse, Users.ListUsers2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/users-summary/{InstanceId}"),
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
        success: { kind: "json", schema: listUsersResponseSchema },
        errorFactory: Users.ListUsers2Error,
      },
      options,
    );
  }

  /**
   * Put User Status
   *
   * @remarks
   * Changes the current status of a user or agent in Connect Customer. If the agent is currently
   * handling a contact, this sets the agent's next status. For more information, see Agent status
   * and Set your next status in the Connect Customer Administrator Guide.
   *
   * @returns Success
   *
   * @throws {@link Users.PutUserStatusError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putUserStatus(
    request: Users.PutUserStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Users.PutUserStatusError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/users/{InstanceId}/{UserId}/status"),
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
          schema: s.optional(s.lazy(() => usersStatusRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Users.PutUserStatusError,
      },
      options,
    );
  }

  /**
   * Update User Identity Info
   *
   * @remarks
   * Updates the identity information for the specified user. We strongly recommend limiting who has
   * the ability to invoke UpdateUserIdentityInfo. Someone with that ability can change the login
   * credentials of other users by changing their email address. This poses a security risk to your
   * organization. They can change the email address of a user to the attacker's email address, and
   * then reset the password through email. For more information, see Best Practices for Security
   * Profiles in the Connect Customer Administrator Guide.
   *
   * @returns Success
   *
   * @throws {@link Users.UpdateUserIdentityInfoError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateUserIdentityInfo(
    request: Users.UpdateUserIdentityInfoRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Users.UpdateUserIdentityInfoError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/users/{InstanceId}/{UserId}/identity-info"),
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
          schema: s.optional(s.lazy(() => usersIdentityInfoRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Users.UpdateUserIdentityInfoError,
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
   * @throws {@link Users.UpdateUserRoutingProfile2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateUserRoutingProfile2(
    request: Users.UpdateUserRoutingProfile2Request,
    options?: RequestOptions,
  ): ApiPromise<string, Users.UpdateUserRoutingProfile2Error> {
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
        errorFactory: Users.UpdateUserRoutingProfile2Error,
      },
      options,
    );
  }
}

export namespace Users {
  export type AssociateTrafficDistributionGroupUserRequest = {
    /**
     * The identifier of the traffic distribution group. This can be the ID or the ARN of the
     * traffic distribution group.
     */
    trafficDistributionGroupId: string;
    body?: TrafficDistributionGroupUserRequest;
  };

  export class AssociateTrafficDistributionGroupUserError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateTrafficDistributionGroupUserError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type CreateUserRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: UsersRequest;
  };

  export class CreateUserError extends ApiError {
    declare readonly payload:
      | Declared<"duplicateResourceException", DuplicateResourceException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateUserError> = [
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

  export type DeleteUserRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the user. */
    userId: string;
  };

  export class DeleteUserError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteUserError> = [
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

  export type DescribeUserRequest = {
    /** The identifier of the user account. */
    userId: string;
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
  };

  export class DescribeUserError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeUserError> = [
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

  export type DisassociateTrafficDistributionGroupUserRequest = {
    /**
     * The identifier of the traffic distribution group. This can be the ID or the ARN of the
     * traffic distribution group.
     */
    trafficDistributionGroupId: string;
    /** The identifier for the user. This can be the ID or the ARN of the user. */
    userId: string;
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
  };

  export class DisassociateTrafficDistributionGroupUserError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateTrafficDistributionGroupUserError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetFederationToken2Request = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
  };

  export class GetFederationToken2Error extends ApiError {
    declare readonly payload:
      | Declared<"duplicateResourceException", DuplicateResourceException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFederationToken2Error> = [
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

  export type ListTrafficDistributionGroupUsersRequest = {
    /**
     * The identifier of the traffic distribution group. This can be the ID or the ARN if the API is
     * being called in the Region where the traffic distribution group was created. The ARN must be
     * provided if the call is from the replicated Region.
     */
    trafficDistributionGroupId: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
  };

  export class ListTrafficDistributionGroupUsersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTrafficDistributionGroupUsersError> = [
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

  export type ListUsers2Request = {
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

  export class ListUsers2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListUsers2Error> = [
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

  export type PutUserStatusRequest = {
    /** The identifier of the user. */
    userId: string;
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: UsersStatusRequest;
  };

  export class PutUserStatusError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutUserStatusError> = [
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

  export type UpdateUserIdentityInfoRequest = {
    /** The identifier of the user account. */
    userId: string;
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: UsersIdentityInfoRequest;
  };

  export class UpdateUserIdentityInfoError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateUserIdentityInfoError> = [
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

  export type UpdateUserRoutingProfile2Request = {
    /** The identifier of the user account. */
    userId: string;
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: UsersRoutingProfileRequest;
  };

  export class UpdateUserRoutingProfile2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateUserRoutingProfile2Error> = [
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
