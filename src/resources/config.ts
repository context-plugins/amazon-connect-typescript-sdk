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
  connectCampaignsAccessDeniedExceptionSchema,
  type ConnectCampaignsAccessDeniedException,
} from "../models/connect-campaigns-access-denied-exception.js";
import {
  connectCampaignsInternalServerExceptionSchema,
  type ConnectCampaignsInternalServerException,
} from "../models/connect-campaigns-internal-server-exception.js";
import {
  connectCampaignsResourceNotFoundExceptionSchema,
  type ConnectCampaignsResourceNotFoundException,
} from "../models/connect-campaigns-resource-not-found-exception.js";
import {
  connectCampaignsThrottlingExceptionSchema,
  type ConnectCampaignsThrottlingException,
} from "../models/connect-campaigns-throttling-exception.js";
import {
  connectCampaignsValidationExceptionSchema,
  type ConnectCampaignsValidationException,
} from "../models/connect-campaigns-validation-exception.js";
import {
  getConnectInstanceConfigResponseSchema,
  type GetConnectInstanceConfigResponse,
} from "../models/get-connect-instance-config-response.js";
import {
  internalServiceExceptionSchema,
  type InternalServiceException,
} from "../models/internal-service-exception.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import {
  invalidStateExceptionSchema,
  type InvalidStateException,
} from "../models/invalid-state-exception.js";
import {
  quickConnectsConfigRequestSchema,
  type QuickConnectsConfigRequest,
} from "../models/quick-connects-config-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { usersConfigRequestSchema, type UsersConfigRequest } from "../models/users-config-request.js";
import type { Servers } from "../servers.js";

export class Config {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Connect Instance Config
   *
   * @remarks
   * Deletes a connect instance config from the specified AWS account.
   *
   * @returns Success
   *
   * @throws {@link Config.DeleteConnectInstanceConfigError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteConnectInstanceConfig(
    request: Config.DeleteConnectInstanceConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Config.DeleteConnectInstanceConfigError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi(
          "/connect-instance/{connectInstanceId}/config",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "connectInstanceId", value: request.connectInstanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Config.DeleteConnectInstanceConfigError,
      },
      options,
    );
  }

  /**
   * Delete Connect Instance Config
   *
   * @remarks
   * Deletes a connect instance config from the specified AWS account.
   *
   * @returns Success
   *
   * @throws {@link Config.DeleteConnectInstanceConfigAmazonConnectServiceConfigApiError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteConnectInstanceConfigAmazonConnectServiceConfigApi(
    request: Config.DeleteConnectInstanceConfigAmazonConnectServiceConfigApiRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Config.DeleteConnectInstanceConfigAmazonConnectServiceConfigApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi(
          "/v2/connect-instance/{connectInstanceId}/config",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "connectInstanceId", value: request.connectInstanceId, schema: s.string() }],
        query: [
          {
            name: "campaignDeletionPolicy",
            value: request.campaignDeletionPolicy,
            schema: s.optional(s.string()),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Config.DeleteConnectInstanceConfigAmazonConnectServiceConfigApiError,
      },
      options,
    );
  }

  /**
   * Get Connect Instance Config
   *
   * @remarks
   * Get the specific Connect instance config.
   *
   * @returns Success
   *
   * @throws {@link Config.GetConnectInstanceConfigError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getConnectInstanceConfig(
    request: Config.GetConnectInstanceConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<GetConnectInstanceConfigResponse, Config.GetConnectInstanceConfigError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi(
          "/connect-instance/{connectInstanceId}/config",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "connectInstanceId", value: request.connectInstanceId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getConnectInstanceConfigResponseSchema },
        errorFactory: Config.GetConnectInstanceConfigError,
      },
      options,
    );
  }

  /**
   * Get Connect Instance Config
   *
   * @remarks
   * Get the specific Connect instance config.
   *
   * @returns Success
   *
   * @throws {@link Config.GetConnectInstanceConfig1Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getConnectInstanceConfig1(
    request: Config.GetConnectInstanceConfig1Request,
    options?: RequestOptions,
  ): ApiPromise<GetConnectInstanceConfigResponse, Config.GetConnectInstanceConfig1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi(
          "/v2/connect-instance/{connectInstanceId}/config",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "connectInstanceId", value: request.connectInstanceId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getConnectInstanceConfigResponseSchema },
        errorFactory: Config.GetConnectInstanceConfig1Error,
      },
      options,
    );
  }

  /**
   * Update Quick Connect Config
   *
   * @remarks
   * Updates the configuration settings for the specified quick connect.
   *
   * @returns Success
   *
   * @throws {@link Config.UpdateQuickConnectConfigError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateQuickConnectConfig(
    request: Config.UpdateQuickConnectConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Config.UpdateQuickConnectConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/quick-connects/{InstanceId}/{QuickConnectId}/config"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "QuickConnectId", value: request.quickConnectId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => quickConnectsConfigRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Config.UpdateQuickConnectConfigError,
      },
      options,
    );
  }

  /**
   * Update User Config
   *
   * @remarks
   * Updates the configuration settings for the specified user, including per-channel auto-accept
   * and after contact work (ACW) timeout settings. This operation replaces the
   * UpdateUserPhoneConfig API. While UpdateUserPhoneConfig applies the same ACW timeout to all
   * channels, UpdateUserConfig allows you to set different auto-accept and ACW timeout values for
   * each channel type.
   *
   * @returns Success
   *
   * @throws {@link Config.UpdateUserConfigError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateUserConfig(
    request: Config.UpdateUserConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Config.UpdateUserConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/users/{InstanceId}/{UserId}/config"),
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
          schema: s.optional(s.lazy(() => usersConfigRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Config.UpdateUserConfigError,
      },
      options,
    );
  }
}

export namespace Config {
  export type DeleteConnectInstanceConfigRequest = {
    connectInstanceId: string;
  };

  export class DeleteConnectInstanceConfigError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"invalidStateException", InvalidStateException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsThrottlingException", ConnectCampaignsThrottlingException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConnectInstanceConfigError> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 409,
        kind: "invalidStateException",
        decode: { kind: "json", schema: invalidStateExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "connectCampaignsThrottlingException",
        decode: { kind: "json", schema: connectCampaignsThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type DeleteConnectInstanceConfigAmazonConnectServiceConfigApiRequest = {
    connectInstanceId: string;
    campaignDeletionPolicy?: string;
  };

  export class DeleteConnectInstanceConfigAmazonConnectServiceConfigApiError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"invalidStateException", InvalidStateException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsThrottlingException", ConnectCampaignsThrottlingException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConnectInstanceConfigAmazonConnectServiceConfigApiError> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 409,
        kind: "invalidStateException",
        decode: { kind: "json", schema: invalidStateExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "connectCampaignsThrottlingException",
        decode: { kind: "json", schema: connectCampaignsThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type GetConnectInstanceConfigRequest = {
    connectInstanceId: string;
  };

  export class GetConnectInstanceConfigError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetConnectInstanceConfigError> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type GetConnectInstanceConfig1Request = {
    connectInstanceId: string;
  };

  export class GetConnectInstanceConfig1Error extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetConnectInstanceConfig1Error> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type UpdateQuickConnectConfigRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier for the quick connect. */
    quickConnectId: string;
    body?: QuickConnectsConfigRequest;
  };

  export class UpdateQuickConnectConfigError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateQuickConnectConfigError> = [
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

  export type UpdateUserConfigRequest = {
    /** The identifier of the user account. */
    userId: string;
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: UsersConfigRequest;
  };

  export class UpdateUserConfigError extends ApiError {
    declare readonly payload:
      | Declared<"conditionalOperationFailedException", ConditionalOperationFailedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateUserConfigError> = [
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
