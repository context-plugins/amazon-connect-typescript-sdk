import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createUserHierarchyGroupResponseSchema,
  type CreateUserHierarchyGroupResponse,
} from "../models/create-user-hierarchy-group-response.js";
import {
  describeUserHierarchyGroupResponseSchema,
  type DescribeUserHierarchyGroupResponse,
} from "../models/describe-user-hierarchy-group-response.js";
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
  resourceInUseExceptionSchema,
  type ResourceInUseException,
} from "../models/resource-in-use-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  userHierarchyGroupsRequestSchema,
  type UserHierarchyGroupsRequest,
} from "../models/user-hierarchy-groups-request.js";
import type { Servers } from "../servers.js";

export class UserHierarchyGroups {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create User Hierarchy Group
   *
   * @remarks
   * Creates a new user hierarchy group.
   *
   * @returns Success
   *
   * @throws {@link UserHierarchyGroups.CreateUserHierarchyGroupError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createUserHierarchyGroup(
    request: UserHierarchyGroups.CreateUserHierarchyGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateUserHierarchyGroupResponse, UserHierarchyGroups.CreateUserHierarchyGroupError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/user-hierarchy-groups/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => userHierarchyGroupsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createUserHierarchyGroupResponseSchema },
        errorFactory: UserHierarchyGroups.CreateUserHierarchyGroupError,
      },
      options,
    );
  }

  /**
   * Delete User Hierarchy Group
   *
   * @remarks
   * Deletes an existing user hierarchy group. It must not be associated with any agents or have any
   * active child groups.
   *
   * @returns Success
   *
   * @throws {@link UserHierarchyGroups.DeleteUserHierarchyGroupError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteUserHierarchyGroup(
    request: UserHierarchyGroups.DeleteUserHierarchyGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<string, UserHierarchyGroups.DeleteUserHierarchyGroupError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/user-hierarchy-groups/{InstanceId}/{HierarchyGroupId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "HierarchyGroupId", value: request.hierarchyGroupId, schema: s.string() },
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: UserHierarchyGroups.DeleteUserHierarchyGroupError,
      },
      options,
    );
  }

  /**
   * Describe User Hierarchy Group
   *
   * @remarks
   * Describes the specified hierarchy group.
   *
   * @returns Success
   *
   * @throws {@link UserHierarchyGroups.DescribeUserHierarchyGroupError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeUserHierarchyGroup(
    request: UserHierarchyGroups.DescribeUserHierarchyGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeUserHierarchyGroupResponse, UserHierarchyGroups.DescribeUserHierarchyGroupError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/user-hierarchy-groups/{InstanceId}/{HierarchyGroupId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "HierarchyGroupId", value: request.hierarchyGroupId, schema: s.string() },
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeUserHierarchyGroupResponseSchema },
        errorFactory: UserHierarchyGroups.DescribeUserHierarchyGroupError,
      },
      options,
    );
  }
}

export namespace UserHierarchyGroups {
  export type CreateUserHierarchyGroupRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: UserHierarchyGroupsRequest;
  };

  export class CreateUserHierarchyGroupError extends ApiError {
    declare readonly payload:
      | Declared<"duplicateResourceException", DuplicateResourceException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateUserHierarchyGroupError> = [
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

  export type DeleteUserHierarchyGroupRequest = {
    /** The identifier of the hierarchy group. */
    hierarchyGroupId: string;
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
  };

  export class DeleteUserHierarchyGroupError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceInUseException", ResourceInUseException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteUserHierarchyGroupError> = [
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

  export type DescribeUserHierarchyGroupRequest = {
    /** The identifier of the hierarchy group. */
    hierarchyGroupId: string;
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
  };

  export class DescribeUserHierarchyGroupError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeUserHierarchyGroupError> = [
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
