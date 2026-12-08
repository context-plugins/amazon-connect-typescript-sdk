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
  attributeTypeVariantVqqcknSchema,
  type AttributeTypeVariantVqqckn,
} from "../models/attribute-type-variant-vqqckn.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createDataTableAttributeResponseSchema,
  type CreateDataTableAttributeResponse,
} from "../models/create-data-table-attribute-response.js";
import {
  dataTablesAttributesAttributeNameRequestSchema,
  type DataTablesAttributesAttributeNameRequest,
} from "../models/data-tables-attributes-attribute-name-request.js";
import {
  dataTablesAttributesRequestListDataTableAttributesSchema,
  type DataTablesAttributesRequestListDataTableAttributes,
} from "../models/data-tables-attributes-request-list-data-table-attributes.js";
import {
  dataTablesAttributesRequestSchema,
  type DataTablesAttributesRequest,
} from "../models/data-tables-attributes-request.js";
import {
  deleteDataTableAttributeResponseSchema,
  type DeleteDataTableAttributeResponse,
} from "../models/delete-data-table-attribute-response.js";
import {
  describeDataTableAttributeResponseSchema,
  type DescribeDataTableAttributeResponse,
} from "../models/describe-data-table-attribute-response.js";
import {
  describeInstanceAttributeResponseSchema,
  type DescribeInstanceAttributeResponse,
} from "../models/describe-instance-attribute-response.js";
import {
  instanceAttributeRequestSchema,
  type InstanceAttributeRequest,
} from "../models/instance-attribute-request.js";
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
  listDataTableAttributesResponseSchema,
  type ListDataTableAttributesResponse,
} from "../models/list-data-table-attributes-response.js";
import {
  listInstanceAttributesResponseSchema,
  type ListInstanceAttributesResponse,
} from "../models/list-instance-attributes-response.js";
import {
  listObjectTypeAttributesResponseSchema,
  type ListObjectTypeAttributesResponse,
} from "../models/list-object-type-attributes-response.js";
import {
  profileInternalServerExceptionSchema,
  type ProfileInternalServerException,
} from "../models/profile-internal-server-exception.js";
import {
  profileResourceNotFoundExceptionSchema,
  type ProfileResourceNotFoundException,
} from "../models/profile-resource-not-found-exception.js";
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
  updateDataTableAttributeResponseSchema,
  type UpdateDataTableAttributeResponse,
} from "../models/update-data-table-attribute-response.js";
import type { Servers } from "../servers.js";

export class Attributes {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Data Table Attribute
   *
   * @remarks
   * Adds an attribute to an existing data table. Creating a new primary attribute uses the empty
   * value for the specified value type for all existing records. This should not affect uniqueness
   * of published data tables since the existing primary values will already be unique. Creating
   * attributes does not create any values. System managed tables may not allow customers to create
   * new attributes.
   *
   * @returns Success
   *
   * @throws {@link Attributes.CreateDataTableAttributeError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDataTableAttribute(
    request: Attributes.CreateDataTableAttributeRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateDataTableAttributeResponse, Attributes.CreateDataTableAttributeError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/data-tables/{InstanceId}/{DataTableId}/attributes"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "DataTableId", value: request.dataTableId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dataTablesAttributesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDataTableAttributeResponseSchema },
        errorFactory: Attributes.CreateDataTableAttributeError,
      },
      options,
    );
  }

  /**
   * Delete Data Table Attribute
   *
   * @remarks
   * Deletes an attribute and all its values from a data table.
   *
   * @returns Success
   *
   * @throws {@link Attributes.DeleteDataTableAttributeError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDataTableAttribute(
    request: Attributes.DeleteDataTableAttributeRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteDataTableAttributeResponse, Attributes.DeleteDataTableAttributeError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/data-tables/{InstanceId}/{DataTableId}/attributes/{AttributeName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "DataTableId", value: request.dataTableId, schema: s.string() },
          { name: "AttributeName", value: request.attributeName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteDataTableAttributeResponseSchema },
        errorFactory: Attributes.DeleteDataTableAttributeError,
      },
      options,
    );
  }

  /**
   * Describe Data Table Attribute
   *
   * @remarks
   * Returns detailed information for a specific data table attribute including its configuration,
   * validation rules, and metadata. "Describe" is a deprecated term but is allowed to maintain
   * consistency with existing operations.
   *
   * @returns Success
   *
   * @throws {@link Attributes.DescribeDataTableAttributeError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDataTableAttribute(
    request: Attributes.DescribeDataTableAttributeRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeDataTableAttributeResponse, Attributes.DescribeDataTableAttributeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/data-tables/{InstanceId}/{DataTableId}/attributes/{AttributeName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "DataTableId", value: request.dataTableId, schema: s.string() },
          { name: "AttributeName", value: request.attributeName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeDataTableAttributeResponseSchema },
        errorFactory: Attributes.DescribeDataTableAttributeError,
      },
      options,
    );
  }

  /**
   * Describe Instance Attribute
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Describes the
   * specified instance attribute.
   *
   * @returns Success
   *
   * @throws {@link Attributes.DescribeInstanceAttributeError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeInstanceAttribute(
    request: Attributes.DescribeInstanceAttributeRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeInstanceAttributeResponse, Attributes.DescribeInstanceAttributeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/attribute/{AttributeType}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "AttributeType", value: request.attributeType, schema: attributeTypeVariantVqqcknSchema },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeInstanceAttributeResponseSchema },
        errorFactory: Attributes.DescribeInstanceAttributeError,
      },
      options,
    );
  }

  /**
   * List Data Table Attributes
   *
   * @remarks
   * Returns all attributes for a specified data table. A maximum of 100 attributes per data table
   * is allowed. Customers can request an increase by using Amazon Web Services Service Quotas. The
   * response can be filtered by specific attribute IDs for CloudFormation integration.
   *
   * @returns Success
   *
   * @throws {@link Attributes.ListDataTableAttributesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDataTableAttributes(
    request: Attributes.ListDataTableAttributesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDataTableAttributesResponse, Attributes.ListDataTableAttributesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/data-tables/{InstanceId}/{DataTableId}/attributes"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "DataTableId", value: request.dataTableId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dataTablesAttributesRequestListDataTableAttributesSchema)),
        },
      },
      {
        success: { kind: "json", schema: listDataTableAttributesResponseSchema },
        errorFactory: Attributes.ListDataTableAttributesError,
      },
      options,
    );
  }

  /**
   * List Instance Attributes
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Returns a
   * paginated list of all attribute types for the given instance.
   *
   * @returns Success
   *
   * @throws {@link Attributes.ListInstanceAttributesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listInstanceAttributes(
    request: Attributes.ListInstanceAttributesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListInstanceAttributesResponse, Attributes.ListInstanceAttributesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/attributes"),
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
        success: { kind: "json", schema: listInstanceAttributesResponseSchema },
        errorFactory: Attributes.ListInstanceAttributesError,
      },
      options,
    );
  }

  /**
   * List Object Type Attributes
   *
   * @remarks
   * Fetch the possible attribute values given the attribute name.
   *
   * @returns Success
   *
   * @throws {@link Attributes.ListObjectTypeAttributesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listObjectTypeAttributes(
    request: Attributes.ListObjectTypeAttributesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListObjectTypeAttributesResponse, Attributes.ListObjectTypeAttributesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/object-types/{ObjectTypeName}/attributes",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "ObjectTypeName", value: request.objectTypeName, schema: s.string() },
        ],
        query: [
          { name: "next-token", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "max-results", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listObjectTypeAttributesResponseSchema },
        errorFactory: Attributes.ListObjectTypeAttributesError,
      },
      options,
    );
  }

  /**
   * Update Data Table Attribute
   *
   * @remarks
   * Updates all properties for an attribute using all properties from CreateDataTableAttribute.
   * There are no other granular update endpoints. It does not act as a patch operation - all
   * properties must be provided. System managed attributes are not mutable by customers. Changing
   * an attribute's validation does not invalidate existing values since validation only runs when
   * values are created or updated.
   *
   * @returns Success
   *
   * @throws {@link Attributes.UpdateDataTableAttributeError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDataTableAttribute(
    request: Attributes.UpdateDataTableAttributeRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateDataTableAttributeResponse, Attributes.UpdateDataTableAttributeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/data-tables/{InstanceId}/{DataTableId}/attributes/{AttributeName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "DataTableId", value: request.dataTableId, schema: s.string() },
          { name: "AttributeName", value: request.attributeName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dataTablesAttributesAttributeNameRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateDataTableAttributeResponseSchema },
        errorFactory: Attributes.UpdateDataTableAttributeError,
      },
      options,
    );
  }

  /**
   * Update Instance Attribute
   *
   * @remarks
   * This API is in preview release for Connect Customer and is subject to change. Updates the value
   * for the specified attribute type.
   *
   * @returns Success
   *
   * @throws {@link Attributes.UpdateInstanceAttributeError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateInstanceAttribute(
    request: Attributes.UpdateInstanceAttributeRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Attributes.UpdateInstanceAttributeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/attribute/{AttributeType}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "AttributeType", value: request.attributeType, schema: attributeTypeVariantVqqcknSchema },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => instanceAttributeRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Attributes.UpdateInstanceAttributeError,
      },
      options,
    );
  }
}

export namespace Attributes {
  export type CreateDataTableAttributeRequest = {
    /** The unique identifier for the Amazon Connect instance. */
    instanceId: string;
    /**
     * The unique identifier for the data table. Must also accept the table ARN with or without a
     * version alias. If the version is provided as part of the identifier or ARN, the version must
     * be one of the two available system managed aliases, $SAVED or $LATEST.
     */
    dataTableId: string;
    body?: DataTablesAttributesRequest;
  };

  export class CreateDataTableAttributeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDataTableAttributeError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeleteDataTableAttributeRequest = {
    /** The unique identifier for the Amazon Connect instance. */
    instanceId: string;
    /** The unique identifier for the data table. */
    dataTableId: string;
    /** The name of the attribute to delete. */
    attributeName: string;
  };

  export class DeleteDataTableAttributeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDataTableAttributeError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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

  export type DescribeDataTableAttributeRequest = {
    /** The unique identifier for the Amazon Connect instance. */
    instanceId: string;
    /**
     * The unique identifier for the data table. Must also accept the table ARN with or without a
     * version alias.
     */
    dataTableId: string;
    /** The name of the attribute to retrieve detailed information for. */
    attributeName: string;
  };

  export class DescribeDataTableAttributeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDataTableAttributeError> = [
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

  export type DescribeInstanceAttributeRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The type of attribute. */
    attributeType: AttributeTypeVariantVqqckn;
  };

  export class DescribeInstanceAttributeError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeInstanceAttributeError> = [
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

  export type ListDataTableAttributesRequest = {
    /** The unique identifier for the Amazon Connect instance. */
    instanceId: string;
    /** The unique identifier for the data table whose attributes should be listed. */
    dataTableId: string;
    /**
     * Specify the pagination token from a previous request to retrieve the next page of results.
     */
    nextToken?: string;
    /** The maximum number of data table attributes to return in one page of results. */
    maxResults?: number;
    body?: DataTablesAttributesRequestListDataTableAttributes;
  };

  export class ListDataTableAttributesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDataTableAttributesError> = [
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

  export type ListInstanceAttributesRequest = {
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
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListInstanceAttributesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListInstanceAttributesError> = [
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

  export type ListObjectTypeAttributesRequest = {
    /** The unique identifier of the domain. */
    domainName: string;
    /** The name of the profile object type. */
    objectTypeName: string;
    /** The pagination token from the previous call. */
    nextToken?: string;
    /** The maximum number of objects returned per page. */
    maxResults?: number;
  };

  export class ListObjectTypeAttributesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListObjectTypeAttributesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateDataTableAttributeRequest = {
    /** The unique identifier for the Amazon Connect instance. */
    instanceId: string;
    /**
     * The unique identifier for the data table. Must also accept the table ARN with or without a
     * version alias.
     */
    dataTableId: string;
    /**
     * The current name of the attribute to update. Used as an identifier since attribute names can
     * be changed.
     */
    attributeName: string;
    body?: DataTablesAttributesAttributeNameRequest;
  };

  export class UpdateDataTableAttributeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDataTableAttributeError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
    ];
  }

  export type UpdateInstanceAttributeRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The type of attribute. Only allowlisted customers can consume USE_CUSTOM_TTS_VOICES. To
     * access this feature, contact Amazon Web Services Support for allowlisting. If you set the
     * attribute type as MESSAGE_STREAMING, you need to update the Lex bot alias resource based
     * policy to include the lex:RecognizeMessageAsync action for the connect instance ARN resource.
     * If you set the attribute type AUTO_MUTE_AGENT_ON_HOLD to true, the system automatically mutes
     * agents while they're on hold and unmutes them when they resume the contact. Agents can't
     * change their mute state while on hold.
     */
    attributeType: AttributeTypeVariantVqqckn;
    body?: InstanceAttributeRequest;
  };

  export class UpdateInstanceAttributeError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateInstanceAttributeError> = [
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
