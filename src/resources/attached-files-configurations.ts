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
  attachedFilesConfigurationsRequestSchema,
  type AttachedFilesConfigurationsRequest,
} from "../models/attached-files-configurations-request.js";
import {
  attachmentScopeVariantRcsleiSchema,
  type AttachmentScopeVariantRcslei,
} from "../models/attachment-scope-variant-rcslei.js";
import {
  describeAttachedFilesConfigurationResponseSchema,
  type DescribeAttachedFilesConfigurationResponse,
} from "../models/describe-attached-files-configuration-response.js";
import {
  internalServiceExceptionSchema,
  type InternalServiceException,
} from "../models/internal-service-exception.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import {
  listAttachedFilesConfigurationsResponseSchema,
  type ListAttachedFilesConfigurationsResponse,
} from "../models/list-attached-files-configurations-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateAttachedFilesConfigurationResponseSchema,
  type UpdateAttachedFilesConfigurationResponse,
} from "../models/update-attached-files-configuration-response.js";
import type { Servers } from "../servers.js";

export class AttachedFilesConfigurations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Attached Files Configuration
   *
   * @remarks
   * Describes the attached files configuration for the specified Connect Customer instance and
   * attachment scope. If a custom configuration exists for the specified attachment scope, the
   * custom configuration is returned. If no custom configuration exists, the default configuration
   * values for that attachment scope are returned.
   *
   * @returns Success
   *
   * @throws {@link AttachedFilesConfigurations.DescribeAttachedFilesConfigurationError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeAttachedFilesConfiguration(
    request: AttachedFilesConfigurations.DescribeAttachedFilesConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DescribeAttachedFilesConfigurationResponse,
    AttachedFilesConfigurations.DescribeAttachedFilesConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/attached-files-configurations/{InstanceId}/{AttachmentScope}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          {
            name: "AttachmentScope",
            value: request.attachmentScope,
            schema: attachmentScopeVariantRcsleiSchema,
          },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeAttachedFilesConfigurationResponseSchema },
        errorFactory: AttachedFilesConfigurations.DescribeAttachedFilesConfigurationError,
      },
      options,
    );
  }

  /**
   * List Attached Files Configurations
   *
   * @remarks
   * Provides summary information about the attached files configurations for the specified Connect
   * Customer instance. This API returns effective configurations (custom overrides or defaults) for
   * each attachment scope. If no custom configuration exists for a scope, the default configuration
   * values are returned.
   *
   * @returns Success
   *
   * @throws {@link AttachedFilesConfigurations.ListAttachedFilesConfigurationsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAttachedFilesConfigurations(
    request: AttachedFilesConfigurations.ListAttachedFilesConfigurationsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListAttachedFilesConfigurationsResponse,
    AttachedFilesConfigurations.ListAttachedFilesConfigurationsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/attached-files-configurations/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAttachedFilesConfigurationsResponseSchema },
        errorFactory: AttachedFilesConfigurations.ListAttachedFilesConfigurationsError,
      },
      options,
    );
  }

  /**
   * Update Attached Files Configuration
   *
   * @remarks
   * Updates the attached files configuration for the specified Connect Customer instance and
   * attachment scope. If no instance-specific configuration exists, this operation creates one.
   * Partial updates are supported—only specified fields are updated, while unspecified fields
   * retain their current values.
   *
   * @returns Success
   *
   * @throws {@link AttachedFilesConfigurations.UpdateAttachedFilesConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateAttachedFilesConfiguration(
    request: AttachedFilesConfigurations.UpdateAttachedFilesConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<
    UpdateAttachedFilesConfigurationResponse,
    AttachedFilesConfigurations.UpdateAttachedFilesConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/attached-files-configurations/{InstanceId}/{AttachmentScope}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          {
            name: "AttachmentScope",
            value: request.attachmentScope,
            schema: attachmentScopeVariantRcsleiSchema,
          },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => attachedFilesConfigurationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateAttachedFilesConfigurationResponseSchema },
        errorFactory: AttachedFilesConfigurations.UpdateAttachedFilesConfigurationError,
      },
      options,
    );
  }
}

export namespace AttachedFilesConfigurations {
  export type DescribeAttachedFilesConfigurationRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The scope of the attachment. Valid values are EMAIL, CHAT, CASE, and TASK. */
    attachmentScope: AttachmentScopeVariantRcslei;
  };

  export class DescribeAttachedFilesConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAttachedFilesConfigurationError> = [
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

  export type ListAttachedFilesConfigurationsRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The maximum number of results to return per page. The default MaxResult size is 100. */
    maxResults?: number;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
  };

  export class ListAttachedFilesConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAttachedFilesConfigurationsError> = [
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

  export type UpdateAttachedFilesConfigurationRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The scope of the attachment. Valid values are EMAIL, CHAT, CASE, and TASK. */
    attachmentScope: AttachmentScopeVariantRcslei;
    body?: AttachedFilesConfigurationsRequest;
  };

  export class UpdateAttachedFilesConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateAttachedFilesConfigurationError> = [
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
}
