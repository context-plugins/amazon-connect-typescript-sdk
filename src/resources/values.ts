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
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import {
  batchCreateDataTableValueResponseSchema,
  type BatchCreateDataTableValueResponse,
} from "../models/batch-create-data-table-value-response.js";
import {
  batchDeleteDataTableValueResponseSchema,
  type BatchDeleteDataTableValueResponse,
} from "../models/batch-delete-data-table-value-response.js";
import {
  batchDescribeDataTableValueResponseSchema,
  type BatchDescribeDataTableValueResponse,
} from "../models/batch-describe-data-table-value-response.js";
import {
  batchUpdateDataTableValueResponseSchema,
  type BatchUpdateDataTableValueResponse,
} from "../models/batch-update-data-table-value-response.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  dataTablesValuesCreateRequestSchema,
  type DataTablesValuesCreateRequest,
} from "../models/data-tables-values-create-request.js";
import {
  dataTablesValuesDeleteRequestSchema,
  type DataTablesValuesDeleteRequest,
} from "../models/data-tables-values-delete-request.js";
import {
  dataTablesValuesDescribeRequestSchema,
  type DataTablesValuesDescribeRequest,
} from "../models/data-tables-values-describe-request.js";
import {
  dataTablesValuesEvaluateRequestSchema,
  type DataTablesValuesEvaluateRequest,
} from "../models/data-tables-values-evaluate-request.js";
import {
  dataTablesValuesListPrimaryRequestSchema,
  type DataTablesValuesListPrimaryRequest,
} from "../models/data-tables-values-list-primary-request.js";
import {
  dataTablesValuesListRequestSchema,
  type DataTablesValuesListRequest,
} from "../models/data-tables-values-list-request.js";
import {
  dataTablesValuesUpdatePrimaryRequestSchema,
  type DataTablesValuesUpdatePrimaryRequest,
} from "../models/data-tables-values-update-primary-request.js";
import {
  dataTablesValuesUpdateRequestSchema,
  type DataTablesValuesUpdateRequest,
} from "../models/data-tables-values-update-request.js";
import {
  evaluateDataTableValuesResponseSchema,
  type EvaluateDataTableValuesResponse,
} from "../models/evaluate-data-table-values-response.js";
import {
  internalServiceExceptionSchema,
  type InternalServiceException,
} from "../models/internal-service-exception.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import {
  listDataTablePrimaryValuesResponseSchema,
  type ListDataTablePrimaryValuesResponse,
} from "../models/list-data-table-primary-values-response.js";
import {
  listDataTableValuesResponseSchema,
  type ListDataTableValuesResponse,
} from "../models/list-data-table-values-response.js";
import {
  listObjectTypeAttributeValuesResponseSchema,
  type ListObjectTypeAttributeValuesResponse,
} from "../models/list-object-type-attribute-values-response.js";
import {
  profileAttributeValuesResponseSchema,
  type ProfileAttributeValuesResponse,
} from "../models/profile-attribute-values-response.js";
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
  updateDataTablePrimaryValuesResponseSchema,
  type UpdateDataTablePrimaryValuesResponse,
} from "../models/update-data-table-primary-values-response.js";
import type { Servers } from "../servers.js";

export class Values {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Create Data Table Value
   *
   * @remarks
   * Creates values for attributes in a data table. The value may be a default or it may be
   * associated with a primary value. The value must pass all customer defined validation as well as
   * the default validation for the value type. The operation must conform to Batch Operation API
   * Standards. Although the standard specifies that successful and failed entities are listed
   * separately in the response, authorization fails if any primary values or attributes are
   * unauthorized. The combination of primary values and the attribute name serve as the identifier
   * for the individual item request.
   *
   * @returns Success
   *
   * @throws {@link Values.BatchCreateDataTableValueError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchCreateDataTableValue(
    request: Values.BatchCreateDataTableValueRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchCreateDataTableValueResponse, Values.BatchCreateDataTableValueError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/data-tables/{InstanceId}/{DataTableId}/values/create"),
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
          schema: s.optional(s.lazy(() => dataTablesValuesCreateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchCreateDataTableValueResponseSchema },
        errorFactory: Values.BatchCreateDataTableValueError,
      },
      options,
    );
  }

  /**
   * Batch Delete Data Table Value
   *
   * @remarks
   * Deletes multiple values from a data table. API users may delete values at any time. When
   * deletion is requested from the admin website, a warning is shown alerting the user of the most
   * recent time the attribute and its values were accessed. System managed values are not deletable
   * by customers.
   *
   * @returns Success
   *
   * @throws {@link Values.BatchDeleteDataTableValueError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchDeleteDataTableValue(
    request: Values.BatchDeleteDataTableValueRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchDeleteDataTableValueResponse, Values.BatchDeleteDataTableValueError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/data-tables/{InstanceId}/{DataTableId}/values/delete"),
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
          schema: s.optional(s.lazy(() => dataTablesValuesDeleteRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchDeleteDataTableValueResponseSchema },
        errorFactory: Values.BatchDeleteDataTableValueError,
      },
      options,
    );
  }

  /**
   * Batch Describe Data Table Value
   *
   * @remarks
   * Retrieves multiple values from a data table without evaluating expressions. Returns the raw
   * stored values along with metadata such as lock versions and modification timestamps. "Describe"
   * is a deprecated term but is allowed to maintain consistency with existing operations.
   *
   * @returns Success
   *
   * @throws {@link Values.BatchDescribeDataTableValueError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchDescribeDataTableValue(
    request: Values.BatchDescribeDataTableValueRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchDescribeDataTableValueResponse, Values.BatchDescribeDataTableValueError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/data-tables/{InstanceId}/{DataTableId}/values/describe"),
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
          schema: s.optional(s.lazy(() => dataTablesValuesDescribeRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchDescribeDataTableValueResponseSchema },
        errorFactory: Values.BatchDescribeDataTableValueError,
      },
      options,
    );
  }

  /**
   * Batch Update Data Table Value
   *
   * @remarks
   * Updates multiple data table values using all properties from BatchCreateDataTableValue. System
   * managed values are not modifiable by customers. The operation requires proper lock versions to
   * prevent concurrent modification conflicts.
   *
   * @returns Success
   *
   * @throws {@link Values.BatchUpdateDataTableValueError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchUpdateDataTableValue(
    request: Values.BatchUpdateDataTableValueRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchUpdateDataTableValueResponse, Values.BatchUpdateDataTableValueError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/data-tables/{InstanceId}/{DataTableId}/values/update"),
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
          schema: s.optional(s.lazy(() => dataTablesValuesUpdateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchUpdateDataTableValueResponseSchema },
        errorFactory: Values.BatchUpdateDataTableValueError,
      },
      options,
    );
  }

  /**
   * Evaluate Data Table Values
   *
   * @remarks
   * Evaluates values at the time of the request and returns them. It considers the request's
   * timezone or the table's timezone, in that order, when accessing time based tables. When a value
   * is accessed, the accessor's identity and the time of access are saved alongside the value to
   * help identify values that are actively in use. The term "Batch" is not included in the
   * operation name since it does not meet all the criteria for a batch operation as specified in
   * Batch Operations: Amazon Web Services API Standards.
   *
   * @returns Success
   *
   * @throws {@link Values.EvaluateDataTableValuesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  evaluateDataTableValues(
    request: Values.EvaluateDataTableValuesRequest,
    options?: RequestOptions,
  ): ApiPromise<EvaluateDataTableValuesResponse, Values.EvaluateDataTableValuesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/data-tables/{InstanceId}/{DataTableId}/values/evaluate"),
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
          schema: s.optional(s.lazy(() => dataTablesValuesEvaluateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: evaluateDataTableValuesResponseSchema },
        errorFactory: Values.EvaluateDataTableValuesError,
      },
      options,
    );
  }

  /**
   * List Data Table Primary Values
   *
   * @remarks
   * Lists all primary value combinations for a given data table. Returns the unique combinations of
   * primary attribute values that identify records in the table. Up to 100 records are returned per
   * request.
   *
   * @returns Success
   *
   * @throws {@link Values.ListDataTablePrimaryValuesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDataTablePrimaryValues(
    request: Values.ListDataTablePrimaryValuesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDataTablePrimaryValuesResponse, Values.ListDataTablePrimaryValuesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/data-tables/{InstanceId}/{DataTableId}/values/list-primary"),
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
          schema: s.optional(s.lazy(() => dataTablesValuesListPrimaryRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listDataTablePrimaryValuesResponseSchema },
        errorFactory: Values.ListDataTablePrimaryValuesError,
      },
      options,
    );
  }

  /**
   * List Data Table Values
   *
   * @remarks
   * Lists values stored in a data table with optional filtering by record IDs or primary attribute
   * values. Returns the raw stored values along with metadata such as lock versions and
   * modification timestamps.
   *
   * @returns Success
   *
   * @throws {@link Values.ListDataTableValuesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDataTableValues(
    request: Values.ListDataTableValuesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDataTableValuesResponse, Values.ListDataTableValuesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/data-tables/{InstanceId}/{DataTableId}/values/list"),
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
          schema: s.optional(s.lazy(() => dataTablesValuesListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listDataTableValuesResponseSchema },
        errorFactory: Values.ListDataTableValuesError,
      },
      options,
    );
  }

  /**
   * List Object Type Attribute Values
   *
   * @remarks
   * The ListObjectTypeAttributeValues API provides access to the most recent distinct values for
   * any specified attribute, making it valuable for real-time data validation and consistency
   * checks within your object types. This API works across domain, supporting both custom and
   * standard object types. The API accepts the object type name, attribute name, and domain name as
   * input parameters and returns values up to the storage limit of approximately 350KB.
   *
   * @returns Success
   *
   * @throws {@link Values.ListObjectTypeAttributeValuesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listObjectTypeAttributeValues(
    request: Values.ListObjectTypeAttributeValuesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListObjectTypeAttributeValuesResponse, Values.ListObjectTypeAttributeValuesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/object-types/{ObjectTypeName}/attributes/{AttributeName}/values",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "ObjectTypeName", value: request.objectTypeName, schema: s.string() },
          { name: "AttributeName", value: request.attributeName, schema: s.string() },
        ],
        query: [
          { name: "next-token", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "max-results", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listObjectTypeAttributeValuesResponseSchema },
        errorFactory: Values.ListObjectTypeAttributeValuesError,
      },
      options,
    );
  }

  /**
   * List Profile Attribute Values
   *
   * @remarks
   * Fetch the possible attribute values given the attribute name.
   *
   * @returns Success
   *
   * @throws {@link Values.ListProfileAttributeValuesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listProfileAttributeValues(
    request: Values.ListProfileAttributeValuesRequest,
    options?: RequestOptions,
  ): ApiPromise<ProfileAttributeValuesResponse, Values.ListProfileAttributeValuesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/profile-attributes/{AttributeName}/values",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "AttributeName", value: request.attributeName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: profileAttributeValuesResponseSchema },
        errorFactory: Values.ListProfileAttributeValuesError,
      },
      options,
    );
  }

  /**
   * Update Data Table Primary Values
   *
   * @remarks
   * Updates the primary values for a record. This operation affects all existing values that are
   * currently associated to the record and its primary values. Users that have restrictions on
   * attributes and/or primary values are not authorized to use this endpoint. The combination of
   * new primary values must be unique within the table.
   *
   * @returns Success
   *
   * @throws {@link Values.UpdateDataTablePrimaryValuesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDataTablePrimaryValues(
    request: Values.UpdateDataTablePrimaryValuesRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateDataTablePrimaryValuesResponse, Values.UpdateDataTablePrimaryValuesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/data-tables/{InstanceId}/{DataTableId}/values/update-primary"),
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
          schema: s.optional(s.lazy(() => dataTablesValuesUpdatePrimaryRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateDataTablePrimaryValuesResponseSchema },
        errorFactory: Values.UpdateDataTablePrimaryValuesError,
      },
      options,
    );
  }
}

export namespace Values {
  export type BatchCreateDataTableValueRequest = {
    /** The unique identifier for the Amazon Connect instance. */
    instanceId: string;
    /**
     * The unique identifier for the data table. Must also accept the table ARN with or without a
     * version alias. If no alias is provided, the default behavior is identical to providing the
     * $LATEST alias.
     */
    dataTableId: string;
    body?: DataTablesValuesCreateRequest;
  };

  export class BatchCreateDataTableValueError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchCreateDataTableValueError> = [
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

  export type BatchDeleteDataTableValueRequest = {
    /** The unique identifier for the Amazon Connect instance. */
    instanceId: string;
    /**
     * The unique identifier for the data table. Must also accept the table ARN with or without a
     * version alias.
     */
    dataTableId: string;
    body?: DataTablesValuesDeleteRequest;
  };

  export class BatchDeleteDataTableValueError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchDeleteDataTableValueError> = [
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

  export type BatchDescribeDataTableValueRequest = {
    /** The unique identifier for the Amazon Connect instance. */
    instanceId: string;
    /**
     * The unique identifier for the data table. Must also accept the table ARN with or without a
     * version alias.
     */
    dataTableId: string;
    body?: DataTablesValuesDescribeRequest;
  };

  export class BatchDescribeDataTableValueError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchDescribeDataTableValueError> = [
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

  export type BatchUpdateDataTableValueRequest = {
    /** The unique identifier for the Amazon Connect instance. */
    instanceId: string;
    /**
     * The unique identifier for the data table. Must also accept the table ARN with or without a
     * version alias.
     */
    dataTableId: string;
    body?: DataTablesValuesUpdateRequest;
  };

  export class BatchUpdateDataTableValueError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchUpdateDataTableValueError> = [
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

  export type EvaluateDataTableValuesRequest = {
    /** The unique identifier for the Amazon Connect instance. */
    instanceId: string;
    /**
     * The unique identifier for the data table. Must also accept the table ARN with or without a
     * version alias.
     */
    dataTableId: string;
    /**
     * Specify the pagination token from a previous request to retrieve the next page of results.
     */
    nextToken?: string;
    /** The maximum number of data table values to return in one page of results. */
    maxResults?: number;
    body?: DataTablesValuesEvaluateRequest;
  };

  export class EvaluateDataTableValuesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<EvaluateDataTableValuesError> = [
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

  export type ListDataTablePrimaryValuesRequest = {
    /** The unique identifier for the Amazon Connect instance. */
    instanceId: string;
    /** The unique identifier for the data table whose primary values should be listed. */
    dataTableId: string;
    /**
     * Specify the pagination token from a previous request to retrieve the next page of results.
     */
    nextToken?: string;
    /** The maximum number of data table primary values to return in one page of results. */
    maxResults?: number;
    body?: DataTablesValuesListPrimaryRequest;
  };

  export class ListDataTablePrimaryValuesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDataTablePrimaryValuesError> = [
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

  export type ListDataTableValuesRequest = {
    /** The unique identifier for the Amazon Connect instance. */
    instanceId: string;
    /** The unique identifier for the data table whose values should be listed. */
    dataTableId: string;
    /**
     * Specify the pagination token from a previous request to retrieve the next page of results.
     */
    nextToken?: string;
    /** The maximum number of data table values to return in one page of results. */
    maxResults?: number;
    body?: DataTablesValuesListRequest;
  };

  export class ListDataTableValuesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDataTableValuesError> = [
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

  export type ListObjectTypeAttributeValuesRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The unique name of the domain object type. */
    objectTypeName: string;
    /** The attribute name. */
    attributeName: string;
    /** The pagination token from the previous call. */
    nextToken?: string;
    /**
     * The maximum number of objects returned per page. Valid Range: Minimum value of 1. Maximum
     * value of 100. If not provided default as 100.
     */
    maxResults?: number;
  };

  export class ListObjectTypeAttributeValuesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListObjectTypeAttributeValuesError> = [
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

  export type ListProfileAttributeValuesRequest = {
    /** The unique identifier of the domain. */
    domainName: string;
    /** The attribute name. */
    attributeName: string;
  };

  export class ListProfileAttributeValuesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProfileAttributeValuesError> = [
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

  export type UpdateDataTablePrimaryValuesRequest = {
    /** The unique identifier for the Amazon Connect instance. */
    instanceId: string;
    /**
     * The unique identifier for the data table. Must also accept the table ARN with or without a
     * version alias. If the version is provided as part of the identifier or ARN, the version must
     * be one of the two available system managed aliases, $SAVED or $LATEST.
     */
    dataTableId: string;
    body?: DataTablesValuesUpdatePrimaryRequest;
  };

  export class UpdateDataTablePrimaryValuesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDataTablePrimaryValuesError> = [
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
}
