import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  associateInstanceStorageConfigResponseSchema,
  type AssociateInstanceStorageConfigResponse,
} from "../models/associate-instance-storage-config-response.js";
import {
  describeInstanceStorageConfigResponseSchema,
  type DescribeInstanceStorageConfigResponse,
} from "../models/describe-instance-storage-config-response.js";
import {
  instanceStorageConfigRequestUpdateInstanceStorageConfigSchema,
  type InstanceStorageConfigRequestUpdateInstanceStorageConfig,
} from "../models/instance-storage-config-request-update-instance-storage-config.js";
import {
  instanceStorageConfigRequestSchema,
  type InstanceStorageConfigRequest,
} from "../models/instance-storage-config-request.js";
import {
  internalServiceExceptionSchema,
  type InternalServiceException,
} from "../models/internal-service-exception.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import {
  listInstanceStorageConfigsResponseSchema,
  type ListInstanceStorageConfigsResponse,
} from "../models/list-instance-storage-configs-response.js";
import {
  resourceConflictExceptionSchema,
  type ResourceConflictException,
} from "../models/resource-conflict-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  resourceTypeVariantZypxlpSchema,
  type ResourceTypeVariantZypxlp,
} from "../models/resource-type-variant-zypxlp.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class StorageConfig {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Instance Storage Config
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Associates a
   * storage resource type for the first time. You can only associate one type of storage
   * configuration in a single call. This means, for example, that you can't define an instance with
   * multiple S3 buckets for storing chat transcripts. This API does not create a resource that
   * doesn't exist. It only associates it to the instance. Ensure that the resource being specified
   * in the storage configuration, like an S3 bucket, exists when being used for association.
   *
   * @returns Success
   *
   * @throws {@link StorageConfig.AssociateInstanceStorageConfigError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateInstanceStorageConfig(
    request: StorageConfig.AssociateInstanceStorageConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<AssociateInstanceStorageConfigResponse, StorageConfig.AssociateInstanceStorageConfigError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/storage-config"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => instanceStorageConfigRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: associateInstanceStorageConfigResponseSchema },
        errorFactory: StorageConfig.AssociateInstanceStorageConfigError,
      },
      options,
    );
  }

  /**
   * Describe Instance Storage Config
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Retrieves the
   * current storage configurations for the specified resource type, association ID, and instance
   * ID.
   *
   * @returns Success
   *
   * @throws {@link StorageConfig.DescribeInstanceStorageConfigError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeInstanceStorageConfig(
    request: StorageConfig.DescribeInstanceStorageConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeInstanceStorageConfigResponse, StorageConfig.DescribeInstanceStorageConfigError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/storage-config/{AssociationId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "AssociationId", value: request.associationId, schema: s.string() },
        ],
        query: [
          { name: "resourceType", value: request.resourceType, schema: resourceTypeVariantZypxlpSchema },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeInstanceStorageConfigResponseSchema },
        errorFactory: StorageConfig.DescribeInstanceStorageConfigError,
      },
      options,
    );
  }

  /**
   * Disassociate Instance Storage Config
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Removes the
   * storage type configurations for the specified resource type and association ID.
   *
   * @returns Success
   *
   * @throws {@link StorageConfig.DisassociateInstanceStorageConfigError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateInstanceStorageConfig(
    request: StorageConfig.DisassociateInstanceStorageConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<string, StorageConfig.DisassociateInstanceStorageConfigError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/storage-config/{AssociationId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "AssociationId", value: request.associationId, schema: s.string() },
        ],
        query: [
          { name: "resourceType", value: request.resourceType, schema: resourceTypeVariantZypxlpSchema },
          { name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: StorageConfig.DisassociateInstanceStorageConfigError,
      },
      options,
    );
  }

  /**
   * List Instance Storage Configs
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Returns a
   * paginated list of storage configs for the identified instance and resource type.
   *
   * @returns Success
   *
   * @throws {@link StorageConfig.ListInstanceStorageConfigs2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listInstanceStorageConfigs2(
    request: StorageConfig.ListInstanceStorageConfigs2Request,
    options?: RequestOptions,
  ): ApiPromise<ListInstanceStorageConfigsResponse, StorageConfig.ListInstanceStorageConfigs2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/storage-configs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "resourceType", value: request.resourceType, schema: resourceTypeVariantZypxlpSchema },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listInstanceStorageConfigsResponseSchema },
        errorFactory: StorageConfig.ListInstanceStorageConfigs2Error,
      },
      options,
    );
  }

  /**
   * Update Instance Storage Config
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Updates an
   * existing configuration for a resource type. This API is idempotent.
   *
   * @returns Success
   *
   * @throws {@link StorageConfig.UpdateInstanceStorageConfigError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateInstanceStorageConfig(
    request: StorageConfig.UpdateInstanceStorageConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<string, StorageConfig.UpdateInstanceStorageConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/storage-config/{AssociationId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "AssociationId", value: request.associationId, schema: s.string() },
        ],
        query: [
          { name: "resourceType", value: request.resourceType, schema: resourceTypeVariantZypxlpSchema },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => instanceStorageConfigRequestUpdateInstanceStorageConfigSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: StorageConfig.UpdateInstanceStorageConfigError,
      },
      options,
    );
  }
}

export namespace StorageConfig {
  export type AssociateInstanceStorageConfigRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: InstanceStorageConfigRequest;
  };

  export class AssociateInstanceStorageConfigError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateInstanceStorageConfigError> = [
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

  export type DescribeInstanceStorageConfigRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The existing association identifier that uniquely identifies the resource type and storage
     * config for the given instance ID.
     */
    associationId: string;
    /** A valid resource type. */
    resourceType: ResourceTypeVariantZypxlp;
  };

  export class DescribeInstanceStorageConfigError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeInstanceStorageConfigError> = [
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

  export type DisassociateInstanceStorageConfigRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The existing association identifier that uniquely identifies the resource type and storage
     * config for the given instance ID.
     */
    associationId: string;
    /** A valid resource type. */
    resourceType: ResourceTypeVariantZypxlp;
    /**
     * A unique, case-sensitive identifier that you provide to ensure the idempotency of the
     * request. If not provided, the Amazon Web Services SDK populates this field. For more
     * information about idempotency, see Making retries safe with idempotent APIs.
     */
    clientToken?: string;
  };

  export class DisassociateInstanceStorageConfigError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateInstanceStorageConfigError> = [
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

  export type ListInstanceStorageConfigs2Request = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** A valid resource type. */
    resourceType: ResourceTypeVariantZypxlp;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListInstanceStorageConfigs2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInstanceStorageConfigs2Error> = [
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

  export type UpdateInstanceStorageConfigRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The existing association identifier that uniquely identifies the resource type and storage
     * config for the given instance ID.
     */
    associationId: string;
    /** A valid resource type. */
    resourceType: ResourceTypeVariantZypxlp;
    body?: InstanceStorageConfigRequestUpdateInstanceStorageConfig;
  };

  export class UpdateInstanceStorageConfigError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateInstanceStorageConfigError> = [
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
