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
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createDataTableResponseSchema,
  type CreateDataTableResponse,
} from "../models/create-data-table-response.js";
import {
  dataTablesRequestUpdateDataTableMetadataSchema,
  type DataTablesRequestUpdateDataTableMetadata,
} from "../models/data-tables-request-update-data-table-metadata.js";
import { dataTablesRequestSchema, type DataTablesRequest } from "../models/data-tables-request.js";
import {
  describeDataTableResponseSchema,
  type DescribeDataTableResponse,
} from "../models/describe-data-table-response.js";
import {
  internalServiceExceptionSchema,
  type InternalServiceException,
} from "../models/internal-service-exception.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import {
  listDataTablesResponseSchema,
  type ListDataTablesResponse,
} from "../models/list-data-tables-response.js";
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
  updateDataTableMetadataResponseSchema,
  type UpdateDataTableMetadataResponse,
} from "../models/update-data-table-metadata-response.js";
import type { Servers } from "../servers.js";

export class DataTables {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Data Table
   *
   * @remarks
   * Creates a new data table with the specified properties. Supports the creation of all table
   * properties except for attributes and values. A table with no attributes and values is a valid
   * state for a table. The number of tables per instance is limited to 100 per instance. Customers
   * can request an increase by using Amazon Web Services Service Quotas.
   *
   * @returns Success
   *
   * @throws {@link DataTables.CreateDataTableError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDataTable(
    request: DataTables.CreateDataTableRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateDataTableResponse, DataTables.CreateDataTableError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/data-tables/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => dataTablesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDataTableResponseSchema },
        errorFactory: DataTables.CreateDataTableError,
      },
      options,
    );
  }

  /**
   * Delete Data Table
   *
   * @remarks
   * Deletes a data table and all associated attributes, versions, audits, and values. Does not
   * update any references to the data table, even from other data tables. This includes dynamic
   * values and conditional validations. System managed data tables are not deletable by customers.
   * API users may delete the table at any time. When deletion is requested from the admin website,
   * a warning is shown alerting the user of the most recent time the table and its values were
   * accessed.
   *
   * @returns Success
   *
   * @throws {@link DataTables.DeleteDataTableError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDataTable(
    request: DataTables.DeleteDataTableRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, DataTables.DeleteDataTableError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/data-tables/{InstanceId}/{DataTableId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "DataTableId", value: request.dataTableId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: DataTables.DeleteDataTableError,
      },
      options,
    );
  }

  /**
   * Describe Data Table
   *
   * @remarks
   * Returns all properties for a data table except for attributes and values. All properties from
   * CreateDataTable are returned as well as properties for region replication, versioning, and
   * system tables. "Describe" is a deprecated term but is allowed to maintain consistency with
   * existing operations.
   *
   * @returns Success
   *
   * @throws {@link DataTables.DescribeDataTableError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDataTable(
    request: DataTables.DescribeDataTableRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeDataTableResponse, DataTables.DescribeDataTableError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/data-tables/{InstanceId}/{DataTableId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "DataTableId", value: request.dataTableId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeDataTableResponseSchema },
        errorFactory: DataTables.DescribeDataTableError,
      },
      options,
    );
  }

  /**
   * List Data Tables
   *
   * @remarks
   * Lists all data tables for the specified Amazon Connect instance. Returns summary information
   * for each table including basic metadata and modification details.
   *
   * @returns Success
   *
   * @throws {@link DataTables.ListDataTablesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDataTables(
    request: DataTables.ListDataTablesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDataTablesResponse, DataTables.ListDataTablesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/data-tables/{InstanceId}"),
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
        success: { kind: "json", schema: listDataTablesResponseSchema },
        errorFactory: DataTables.ListDataTablesError,
      },
      options,
    );
  }

  /**
   * Update Data Table Metadata
   *
   * @remarks
   * Updates the metadata properties of a data table. Accepts all fields similar to CreateDataTable,
   * except for fields and tags. There are no other granular update endpoints. It does not act as a
   * patch operation - all properties must be provided or defaults will be used. Fields follow the
   * same requirements as CreateDataTable.
   *
   * @returns Success
   *
   * @throws {@link DataTables.UpdateDataTableMetadataError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDataTableMetadata(
    request: DataTables.UpdateDataTableMetadataRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateDataTableMetadataResponse, DataTables.UpdateDataTableMetadataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/data-tables/{InstanceId}/{DataTableId}"),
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
          schema: s.optional(s.lazy(() => dataTablesRequestUpdateDataTableMetadataSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateDataTableMetadataResponseSchema },
        errorFactory: DataTables.UpdateDataTableMetadataError,
      },
      options,
    );
  }
}

export namespace DataTables {
  export type CreateDataTableRequest = {
    /**
     * The unique identifier for the Amazon Connect instance where the data table will be created.
     */
    instanceId: string;
    body?: DataTablesRequest;
  };

  export class CreateDataTableError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDataTableError> = [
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

  export type DeleteDataTableRequest = {
    /** The unique identifier for the Amazon Connect instance. */
    instanceId: string;
    /**
     * The unique identifier for the data table to delete. Must also accept the table ARN. Fails
     * with an error if the version is provided and is not $LATEST.
     */
    dataTableId: string;
  };

  export class DeleteDataTableError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDataTableError> = [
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

  export type DescribeDataTableRequest = {
    /** The unique identifier for the Amazon Connect instance. */
    instanceId: string;
    /**
     * The unique identifier for the data table. Must also accept the table ARN with or without a
     * version alias. If no alias is provided, the default behavior is identical to providing the
     * $LATEST alias.
     */
    dataTableId: string;
  };

  export class DescribeDataTableError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDataTableError> = [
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

  export type ListDataTablesRequest = {
    /** The unique identifier for the Amazon Connect instance whose data tables should be listed. */
    instanceId: string;
    /**
     * Specify the pagination token from a previous request to retrieve the next page of results.
     */
    nextToken?: string;
    /** The maximum number of data tables to return in one page of results. */
    maxResults?: number;
  };

  export class ListDataTablesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDataTablesError> = [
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

  export type UpdateDataTableMetadataRequest = {
    /** The unique identifier for the Amazon Connect instance. */
    instanceId: string;
    /**
     * The unique identifier for the data table. Must also accept the table ARN with or without a
     * version alias. If the version is provided as part of the identifier or ARN, the version must
     * be $LATEST. Providing any other alias fails with an error.
     */
    dataTableId: string;
    body?: DataTablesRequestUpdateDataTableMetadata;
  };

  export class UpdateDataTableMetadataError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDataTableMetadataError> = [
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
