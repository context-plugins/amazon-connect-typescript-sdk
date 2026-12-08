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
  createTestCaseResponseSchema,
  type CreateTestCaseResponse,
} from "../models/create-test-case-response.js";
import {
  describeTestCaseResponseSchema,
  type DescribeTestCaseResponse,
} from "../models/describe-test-case-response.js";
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
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  statusDescribeTestCaseSchema,
  type StatusDescribeTestCase,
} from "../models/status-describe-test-case.js";
import {
  testCasesRequestUpdateTestCaseSchema,
  type TestCasesRequestUpdateTestCase,
} from "../models/test-cases-request-update-test-case.js";
import { testCasesRequestSchema, type TestCasesRequest } from "../models/test-cases-request.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class TestCases {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Test Case
   *
   * @remarks
   * Creates a test case with its content and metadata for the specified Amazon Connect instance.
   *
   * @returns Success
   *
   * @throws {@link TestCases.CreateTestCaseError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTestCase(
    request: TestCases.CreateTestCaseRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateTestCaseResponse, TestCases.CreateTestCaseError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/test-cases/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [
          { name: "x-amz-resource-id", value: request.xAmzResourceId, schema: s.optional(s.string()) },
          {
            name: "x-amz-last-modified-time",
            value: request.xAmzLastModifiedTime,
            schema: s.optional(s.dateTime()),
          },
          {
            name: "x-amz-last-modified-region",
            value: request.xAmzLastModifiedRegion,
            schema: s.optional(s.string()),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => testCasesRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createTestCaseResponseSchema },
        errorFactory: TestCases.CreateTestCaseError,
      },
      options,
    );
  }

  /**
   * Delete Test Case
   *
   * @remarks
   * Deletes the test case that has already been created for the specified Amazon Connect instance.
   *
   * @returns Success
   *
   * @throws {@link TestCases.DeleteTestCaseError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTestCase(
    request: TestCases.DeleteTestCaseRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, TestCases.DeleteTestCaseError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/test-cases/{InstanceId}/{TestCaseId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "TestCaseId", value: request.testCaseId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: TestCases.DeleteTestCaseError,
      },
      options,
    );
  }

  /**
   * Describe Test Case
   *
   * @remarks
   * Describes the specified test case and allows you to get the content and metadata of the test
   * case for the specified Amazon Connect instance.
   *
   * @returns Success
   *
   * @throws {@link TestCases.DescribeTestCaseError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTestCase(
    request: TestCases.DescribeTestCaseRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeTestCaseResponse, TestCases.DescribeTestCaseError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/test-cases/{InstanceId}/{TestCaseId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "TestCaseId", value: request.testCaseId, schema: s.string() },
        ],
        query: [
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusDescribeTestCaseSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeTestCaseResponseSchema },
        errorFactory: TestCases.DescribeTestCaseError,
      },
      options,
    );
  }

  /**
   * Update Test Case
   *
   * @remarks
   * Updates any of the metadata for a test case, such as the name, description, and status or
   * content of an existing test case. This API doesn't allow customers to update the tags of the
   * test case resource for the specified Amazon Connect instance.
   *
   * @returns Success
   *
   * @throws {@link TestCases.UpdateTestCaseError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateTestCase(
    request: TestCases.UpdateTestCaseRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, TestCases.UpdateTestCaseError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/test-cases/{InstanceId}/{TestCaseId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "TestCaseId", value: request.testCaseId, schema: s.string() },
        ],
        query: [],
        headers: [
          {
            name: "x-amz-last-modified-time",
            value: request.xAmzLastModifiedTime,
            schema: s.optional(s.dateTime()),
          },
          {
            name: "x-amz-last-modified-region",
            value: request.xAmzLastModifiedRegion,
            schema: s.optional(s.string()),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => testCasesRequestUpdateTestCaseSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: TestCases.UpdateTestCaseError,
      },
      options,
    );
  }
}

export namespace TestCases {
  export type CreateTestCaseRequest = {
    /** The identifier of the Amazon Connect instance. */
    instanceId: string;
    /**
     * Id of the test case if you want to create it in a replica region using Amazon Connect Global
     * Resiliency
     */
    xAmzResourceId?: string;
    /** The time at which the resource was last modified. */
    xAmzLastModifiedTime?: Date;
    /** The region in which the resource was last modified */
    xAmzLastModifiedRegion?: string;
    body?: TestCasesRequest;
  };

  export class CreateTestCaseError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"duplicateResourceException", DuplicateResourceException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTestCaseError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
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
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
    ];
  }

  export type DeleteTestCaseRequest = {
    /** The identifier of the Amazon Connect instance. */
    instanceId: string;
    /** The identifier of the test case to delete. */
    testCaseId: string;
  };

  export class DeleteTestCaseError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTestCaseError> = [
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

  export type DescribeTestCaseRequest = {
    /** The identifier of the Amazon Connect instance. */
    instanceId: string;
    /** The identifier of the test case. */
    testCaseId: string;
    /**
     * The status of the test case version to retrieve. If not specified, returns the published
     * version if available, otherwise returns the saved version.
     */
    status?: StatusDescribeTestCase;
  };

  export class DescribeTestCaseError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTestCaseError> = [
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

  export type UpdateTestCaseRequest = {
    /** The identifier of the Amazon Connect instance. */
    instanceId: string;
    /** The identifier of the test case to update. */
    testCaseId: string;
    /** The time at which the resource was last modified. */
    xAmzLastModifiedTime?: Date;
    /** The region in which the resource was last modified */
    xAmzLastModifiedRegion?: string;
    body?: TestCasesRequestUpdateTestCase;
  };

  export class UpdateTestCaseError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"duplicateResourceException", DuplicateResourceException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateTestCaseError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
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
}
