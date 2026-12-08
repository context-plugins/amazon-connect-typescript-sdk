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
  createSecurityProfileResponseSchema,
  type CreateSecurityProfileResponse,
} from "../models/create-security-profile-response.js";
import {
  describeSecurityProfileResponseSchema,
  type DescribeSecurityProfileResponse,
} from "../models/describe-security-profile-response.js";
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
  listSecurityProfilesResponseSchema,
  type ListSecurityProfilesResponse,
} from "../models/list-security-profiles-response.js";
import {
  resourceInUseExceptionSchema,
  type ResourceInUseException,
} from "../models/resource-in-use-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  securityProfilesRequestUpdateSecurityProfileSchema,
  type SecurityProfilesRequestUpdateSecurityProfile,
} from "../models/security-profiles-request-update-security-profile.js";
import {
  securityProfilesRequestSchema,
  type SecurityProfilesRequest,
} from "../models/security-profiles-request.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  usersSecurityProfilesRequestSchema,
  type UsersSecurityProfilesRequest,
} from "../models/users-security-profiles-request.js";
import type { Servers } from "../servers.js";

export class SecurityProfiles {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Security Profile
   *
   * @remarks
   * Creates a security profile. For information about security profiles, see Security Profiles in
   * the Connect Customer Administrator Guide. For a mapping of the API name and user interface name
   * of the security profile permissions, see List of security profile permissions.
   *
   * @returns Success
   *
   * @throws {@link SecurityProfiles.CreateSecurityProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSecurityProfile(
    request: SecurityProfiles.CreateSecurityProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateSecurityProfileResponse, SecurityProfiles.CreateSecurityProfileError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/security-profiles/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => securityProfilesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createSecurityProfileResponseSchema },
        errorFactory: SecurityProfiles.CreateSecurityProfileError,
      },
      options,
    );
  }

  /**
   * Delete Security Profile
   *
   * @remarks
   * Deletes a security profile.
   *
   * @returns Success
   *
   * @throws {@link SecurityProfiles.DeleteSecurityProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSecurityProfile(
    request: SecurityProfiles.DeleteSecurityProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<string, SecurityProfiles.DeleteSecurityProfileError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/security-profiles/{InstanceId}/{SecurityProfileId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "SecurityProfileId", value: request.securityProfileId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: SecurityProfiles.DeleteSecurityProfileError,
      },
      options,
    );
  }

  /**
   * Describe Security Profile
   *
   * @remarks
   * Gets basic information about the security profile. For information about security profiles, see
   * Security Profiles in the Connect Customer Administrator Guide. For a mapping of the API name
   * and user interface name of the security profile permissions, see List of security profile
   * permissions.
   *
   * @returns Success
   *
   * @throws {@link SecurityProfiles.DescribeSecurityProfileError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeSecurityProfile(
    request: SecurityProfiles.DescribeSecurityProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeSecurityProfileResponse, SecurityProfiles.DescribeSecurityProfileError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/security-profiles/{InstanceId}/{SecurityProfileId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "SecurityProfileId", value: request.securityProfileId, schema: s.string() },
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeSecurityProfileResponseSchema },
        errorFactory: SecurityProfiles.DescribeSecurityProfileError,
      },
      options,
    );
  }

  /**
   * List Security Profiles
   *
   * @remarks
   * Provides summary information about the security profiles for the specified Connect Customer
   * instance. For more information about security profiles, see Security Profiles in the Connect
   * Customer Administrator Guide. For a mapping of the API name and user interface name of the
   * security profile permissions, see List of security profile permissions.
   *
   * @returns Success
   *
   * @throws {@link SecurityProfiles.ListSecurityProfiles2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSecurityProfiles2(
    request: SecurityProfiles.ListSecurityProfiles2Request,
    options?: RequestOptions,
  ): ApiPromise<ListSecurityProfilesResponse, SecurityProfiles.ListSecurityProfiles2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/security-profiles-summary/{InstanceId}"),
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
        success: { kind: "json", schema: listSecurityProfilesResponseSchema },
        errorFactory: SecurityProfiles.ListSecurityProfiles2Error,
      },
      options,
    );
  }

  /**
   * Update Security Profile
   *
   * @remarks
   * Updates a security profile. For information about security profiles, see Security Profiles in
   * the Connect Customer Administrator Guide. For a mapping of the API name and user interface name
   * of the security profile permissions, see List of security profile permissions.
   *
   * @returns Success
   *
   * @throws {@link SecurityProfiles.UpdateSecurityProfileError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSecurityProfile(
    request: SecurityProfiles.UpdateSecurityProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<string, SecurityProfiles.UpdateSecurityProfileError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/security-profiles/{InstanceId}/{SecurityProfileId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "SecurityProfileId", value: request.securityProfileId, schema: s.string() },
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => securityProfilesRequestUpdateSecurityProfileSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: SecurityProfiles.UpdateSecurityProfileError,
      },
      options,
    );
  }

  /**
   * Update User Security Profiles
   *
   * @remarks
   * Assigns the specified security profiles to the specified user.
   *
   * @returns Success
   *
   * @throws {@link SecurityProfiles.UpdateUserSecurityProfilesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateUserSecurityProfiles(
    request: SecurityProfiles.UpdateUserSecurityProfilesRequest,
    options?: RequestOptions,
  ): ApiPromise<string, SecurityProfiles.UpdateUserSecurityProfilesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/users/{InstanceId}/{UserId}/security-profiles"),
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
          schema: s.optional(s.lazy(() => usersSecurityProfilesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: SecurityProfiles.UpdateUserSecurityProfilesError,
      },
      options,
    );
  }
}

export namespace SecurityProfiles {
  export type CreateSecurityProfileRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: SecurityProfilesRequest;
  };

  export class CreateSecurityProfileError extends ApiError {
    declare readonly payload:
      | Declared<"duplicateResourceException", DuplicateResourceException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSecurityProfileError> = [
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

  export type DeleteSecurityProfileRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier for the security profle. */
    securityProfileId: string;
  };

  export class DeleteSecurityProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceInUseException", ResourceInUseException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSecurityProfileError> = [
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

  export type DescribeSecurityProfileRequest = {
    /** The identifier for the security profle. */
    securityProfileId: string;
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
  };

  export class DescribeSecurityProfileError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeSecurityProfileError> = [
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

  export type ListSecurityProfiles2Request = {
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

  export class ListSecurityProfiles2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSecurityProfiles2Error> = [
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

  export type UpdateSecurityProfileRequest = {
    /** The identifier for the security profle. */
    securityProfileId: string;
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: SecurityProfilesRequestUpdateSecurityProfile;
  };

  export class UpdateSecurityProfileError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSecurityProfileError> = [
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

  export type UpdateUserSecurityProfilesRequest = {
    /** The identifier of the user account. */
    userId: string;
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: UsersSecurityProfilesRequest;
  };

  export class UpdateUserSecurityProfilesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateUserSecurityProfilesError> = [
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
