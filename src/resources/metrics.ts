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
import { createMetricResponseSchema, type CreateMetricResponse } from "../models/create-metric-response.js";
import {
  describeMetricResponseSchema,
  type DescribeMetricResponse,
} from "../models/describe-metric-response.js";
import {
  duplicateResourceExceptionSchema,
  type DuplicateResourceException,
} from "../models/duplicate-resource-exception.js";
import {
  getContactMetricsResponseSchema,
  type GetContactMetricsResponse,
} from "../models/get-contact-metrics-response.js";
import {
  getCurrentMetricDataResponseSchema,
  type GetCurrentMetricDataResponse,
} from "../models/get-current-metric-data-response.js";
import {
  getCurrentUserDataResponseSchema,
  type GetCurrentUserDataResponse,
} from "../models/get-current-user-data-response.js";
import {
  getMetricDataResponseSchema,
  type GetMetricDataResponse,
} from "../models/get-metric-data-response.js";
import {
  getMetricDataV2ResponseSchema,
  type GetMetricDataV2Response,
} from "../models/get-metric-data-v2-response.js";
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
import { listMetricsResponseSchema, type ListMetricsResponse } from "../models/list-metrics-response.js";
import {
  metricsContactRequestSchema,
  type MetricsContactRequest,
} from "../models/metrics-contact-request.js";
import {
  metricsCurrentRequestSchema,
  type MetricsCurrentRequest,
} from "../models/metrics-current-request.js";
import { metricsDataRequestSchema, type MetricsDataRequest } from "../models/metrics-data-request.js";
import {
  metricsDefinitionsRequestSchema,
  type MetricsDefinitionsRequest,
} from "../models/metrics-definitions-request.js";
import {
  metricsHistoricalRequestSchema,
  type MetricsHistoricalRequest,
} from "../models/metrics-historical-request.js";
import {
  metricsUserdataRequestSchema,
  type MetricsUserdataRequest,
} from "../models/metrics-userdata-request.js";
import {
  resourceInUseExceptionSchema,
  type ResourceInUseException,
} from "../models/resource-in-use-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { typeListMetricsSchema, type TypeListMetrics } from "../models/type-list-metrics.js";
import type { Servers } from "../servers.js";

export class Metrics {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Metric
   *
   * @remarks
   * Creates a new metric definition for the specified Connect Customer instance. You can create
   * custom metrics that use formulas referencing existing Amazon Web Services-managed metrics,
   * optionally with filters applied.
   *
   * @returns Success
   *
   * @throws {@link Metrics.CreateMetricError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createMetric(
    request: Metrics.CreateMetricRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateMetricResponse, Metrics.CreateMetricError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/metrics/definitions/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => metricsDefinitionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createMetricResponseSchema },
        errorFactory: Metrics.CreateMetricError,
      },
      options,
    );
  }

  /**
   * Delete Metric
   *
   * @remarks
   * Deletes an existing metric from the specified Connect Customer instance. This operation fails
   * with ResourceConflictException if the metric is currently in use in a dashboard.
   *
   * @returns Success
   *
   * @throws {@link Metrics.DeleteMetricError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteMetric(
    request: Metrics.DeleteMetricRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Metrics.DeleteMetricError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/metrics/definitions/{InstanceId}/{MetricId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "MetricId", value: request.metricId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Metrics.DeleteMetricError,
      },
      options,
    );
  }

  /**
   * Describe Metric
   *
   * @remarks
   * Retrieves the full definition of an existing metric from the specified Connect Customer
   * instance.
   *
   * @returns Success
   *
   * @throws {@link Metrics.DescribeMetricError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeMetric(
    request: Metrics.DescribeMetricRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeMetricResponse, Metrics.DescribeMetricError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/metrics/definitions/{InstanceId}/{MetricId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "MetricId", value: request.metricId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeMetricResponseSchema },
        errorFactory: Metrics.DescribeMetricError,
      },
      options,
    );
  }

  /**
   * Get Contact Metrics
   *
   * @remarks
   * Retrieves contact metric data for a specified contact. Use cases Following are common use cases
   * for position in queue and estimated wait time: Customer-Facing Wait Time Announcements -
   * Display or announce the estimated wait time and position in queue to customers before or during
   * their queue experience. Callback Offerings - Offer customers a callback option when the
   * estimated wait time or position in queue exceeds a defined threshold. Queue Routing Decisions -
   * Route incoming contacts to less congested queues by comparing estimated wait time and position
   * in queue across multiple queues. Self-Service Deflection - Redirect customers to self-service
   * options like chatbots or FAQs when estimated wait time is high or position in queue is
   * unfavorable. Important things to know Metrics are only available while the contact is actively
   * in queue. For more information, see the Position in queue metric in the Connect Customer
   * Administrator Guide. Endpoints: See Connect Customer endpoints and quotas.
   *
   * @returns Success
   *
   * @throws {@link Metrics.GetContactMetricsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getContactMetrics(
    request: Metrics.GetContactMetricsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetContactMetricsResponse, Metrics.GetContactMetricsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/metrics/contact"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => metricsContactRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getContactMetricsResponseSchema },
        errorFactory: Metrics.GetContactMetricsError,
      },
      options,
    );
  }

  /**
   * Get Current Metric Data
   *
   * @remarks
   * Gets the real-time metric data from the specified Connect Customer instance. For a description
   * of each metric, see Metrics definitions in the Connect Customer Administrator Guide. When you
   * make a successful API request, you can expect the following metric values in the response:
   * Metric value is null: The calculation cannot be performed due to divide by zero or insufficient
   * data Metric value is a number (including 0) of defined type: The number provided is the
   * calculation result MetricResult list is empty: The request cannot find any data in the system
   * The following guidelines can help you work with the API: Each dimension in the metric response
   * must contain a value Each item in MetricResult must include all requested metrics If the
   * response is slow due to large result sets, try these approaches: Add filters to reduce the
   * amount of data returned
   *
   * @returns Success
   *
   * @throws {@link Metrics.GetCurrentMetricDataError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCurrentMetricData(
    request: Metrics.GetCurrentMetricDataRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCurrentMetricDataResponse, Metrics.GetCurrentMetricDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/metrics/current/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => metricsCurrentRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getCurrentMetricDataResponseSchema },
        errorFactory: Metrics.GetCurrentMetricDataError,
      },
      options,
    );
  }

  /**
   * Get Current User Data
   *
   * @remarks
   * Gets the real-time active user data from the specified Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link Metrics.GetCurrentUserDataError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCurrentUserData(
    request: Metrics.GetCurrentUserDataRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCurrentUserDataResponse, Metrics.GetCurrentUserDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/metrics/userdata/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => metricsUserdataRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getCurrentUserDataResponseSchema },
        errorFactory: Metrics.GetCurrentUserDataError,
      },
      options,
    );
  }

  /**
   * Get Metric Data
   *
   * @remarks
   * Gets historical metric data from the specified Connect Customer instance. For a description of
   * each historical metric, see Metrics definitions in the Connect Customer Administrator Guide. We
   * recommend using the GetMetricDataV2 API. It provides more flexibility, features, and the
   * ability to query longer time ranges than GetMetricData. Use it to retrieve historical agent and
   * contact metrics for the last 3 months, at varying intervals. You can also use it to build
   * custom dashboards to measure historical queue and agent performance. For example, you can track
   * the number of incoming contacts for the last 7 days, with data split by day, to see how contact
   * volume changed per day of the week.
   *
   * @returns Success
   *
   * @throws {@link Metrics.GetMetricDataError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMetricData(
    request: Metrics.GetMetricDataRequest,
    options?: RequestOptions,
  ): ApiPromise<GetMetricDataResponse, Metrics.GetMetricDataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/metrics/historical/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => metricsHistoricalRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getMetricDataResponseSchema },
        errorFactory: Metrics.GetMetricDataError,
      },
      options,
    );
  }

  /**
   * Get Metric Data V2
   *
   * @remarks
   * Gets metric data from the specified Connect Customer instance. GetMetricDataV2 offers more
   * features than GetMetricData, the previous version of this API. It has new metrics, offers
   * filtering at a metric level, and offers the ability to filter and group data by channels,
   * queues, routing profiles, agents, and agent hierarchy levels. It can retrieve historical data
   * for the last 3 months, at varying intervals. It does not support agent queues. For a
   * description of the historical metrics that are supported by GetMetricDataV2 and GetMetricData,
   * see Metrics definitions in the Connect Customer Administrator Guide. When you make a successful
   * API request, you can expect the following metric values in the response: Metric value is null:
   * The calculation cannot be performed due to divide by zero or insufficient data Metric value is
   * a number (including 0) of defined type: The number provided is the calculation result
   * MetricResult list is empty: The request cannot find any data in the system The following
   * guidelines can help you work with the API: Each dimension in the metric response must contain a
   * value Each item in MetricResult must include all requested metrics If the response is slow due
   * to
   *
   * @returns Success
   *
   * @throws {@link Metrics.GetMetricDataV2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getMetricDataV2(
    request: Metrics.GetMetricDataV2Request = {},
    options?: RequestOptions,
  ): ApiPromise<GetMetricDataV2Response, Metrics.GetMetricDataV2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/metrics/data"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => metricsDataRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getMetricDataV2ResponseSchema },
        errorFactory: Metrics.GetMetricDataV2Error,
      },
      options,
    );
  }

  /**
   * List Metrics
   *
   * @remarks
   * Retrieves a paginated list of metric summaries for the specified Connect Customer instance. Use
   * pagination to ensure that the operation returns quickly and successfully.
   *
   * @returns Success
   *
   * @throws {@link Metrics.ListMetricsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listMetrics(
    request: Metrics.ListMetricsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListMetricsResponse, Metrics.ListMetricsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/metrics/definitions/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "type", value: request.type, schema: s.optional(s.lazy(() => typeListMetricsSchema)) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listMetricsResponseSchema },
        errorFactory: Metrics.ListMetricsError,
      },
      options,
    );
  }
}

export namespace Metrics {
  export type CreateMetricRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: MetricsDefinitionsRequest;
  };

  export class CreateMetricError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"duplicateResourceException", DuplicateResourceException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateMetricError> = [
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
    ];
  }

  export type DeleteMetricRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the metric to delete. */
    metricId: string;
  };

  export class DeleteMetricError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceInUseException", ResourceInUseException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMetricError> = [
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

  export type DescribeMetricRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The identifier of the metric to describe. Adding the $SAVED qualifier will describe the saved
     * version of the metric. Adding $LATEST or omitting a qualifier will describe the published
     * version.
     */
    metricId: string;
  };

  export class DescribeMetricError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeMetricError> = [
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

  export type GetContactMetricsRequest = {
    body?: MetricsContactRequest;
  };

  export class GetContactMetricsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContactMetricsError> = [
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

  export type GetCurrentMetricDataRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: MetricsCurrentRequest;
  };

  export class GetCurrentMetricDataError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCurrentMetricDataError> = [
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

  export type GetCurrentUserDataRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: MetricsUserdataRequest;
  };

  export class GetCurrentUserDataError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCurrentUserDataError> = [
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

  export type GetMetricDataRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: MetricsHistoricalRequest;
  };

  export class GetMetricDataError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMetricDataError> = [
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

  export type GetMetricDataV2Request = {
    body?: MetricsDataRequest;
  };

  export class GetMetricDataV2Error extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMetricDataV2Error> = [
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

  export type ListMetricsRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The type of metrics to list. Valid values: AWS_MANAGED | CUSTOMER_MANAGED. */
    type?: TypeListMetrics;
    /** The maximum number of results to return per page. */
    maxResults?: number;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
  };

  export class ListMetricsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMetricsError> = [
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
