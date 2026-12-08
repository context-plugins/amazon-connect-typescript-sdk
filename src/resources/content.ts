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
  contactFlowModulesContentRequestSchema,
  type ContactFlowModulesContentRequest,
} from "../models/contact-flow-modules-content-request.js";
import {
  contactFlowsContentRequestSchema,
  type ContactFlowsContentRequest,
} from "../models/contact-flows-content-request.js";
import {
  internalServiceExceptionSchema,
  type InternalServiceException,
} from "../models/internal-service-exception.js";
import {
  invalidContactFlowExceptionSchema,
  type InvalidContactFlowException,
} from "../models/invalid-contact-flow-exception.js";
import {
  invalidContactFlowModuleExceptionSchema,
  type InvalidContactFlowModuleException,
} from "../models/invalid-contact-flow-module-exception.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import {
  metricsDefinitionsContentRequestSchema,
  type MetricsDefinitionsContentRequest,
} from "../models/metrics-definitions-content-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class Content {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Update Contact Flow Content
   *
   * @remarks
   * Updates the specified flow. You can also create and update flows using the Connect Customer
   * Flow language. Use the $SAVED alias in the request to describe the SAVED content of a Flow. For
   * example, arn:aws:.../contact-flow/{id}:$SAVED. After a flow is published, $SAVED needs to be
   * supplied to view saved content that has not been published.
   *
   * @returns Success
   *
   * @throws {@link Content.UpdateContactFlowContentError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateContactFlowContent(
    request: Content.UpdateContactFlowContentRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Content.UpdateContactFlowContentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contact-flows/{InstanceId}/{ContactFlowId}/content"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ContactFlowId", value: request.contactFlowId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactFlowsContentRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Content.UpdateContactFlowContentError,
      },
      options,
    );
  }

  /**
   * Update Contact Flow Module Content
   *
   * @remarks
   * Updates specified flow module for the specified Connect Customer instance. Use the $SAVED alias
   * in the request to describe the SAVED content of a Flow. For example,
   * arn:aws:.../contact-flow/{id}:$SAVED. After a flow is published, $SAVED needs to be supplied to
   * view saved content that has not been published.
   *
   * @returns Success
   *
   * @throws {@link Content.UpdateContactFlowModuleContentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateContactFlowModuleContent(
    request: Content.UpdateContactFlowModuleContentRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Content.UpdateContactFlowModuleContentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/contact-flow-modules/{InstanceId}/{ContactFlowModuleId}/content",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ContactFlowModuleId", value: request.contactFlowModuleId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactFlowModulesContentRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Content.UpdateContactFlowModuleContentError,
      },
      options,
    );
  }

  /**
   * Update Metric Content
   *
   * @remarks
   * Updates the calculation, unit, and/or trend indicator of an existing metric in the specified
   * Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link Content.UpdateMetricContentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateMetricContent(
    request: Content.UpdateMetricContentRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Content.UpdateMetricContentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/metrics/definitions/{InstanceId}/{MetricId}/content"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "MetricId", value: request.metricId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => metricsDefinitionsContentRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Content.UpdateMetricContentError,
      },
      options,
    );
  }
}

export namespace Content {
  export type UpdateContactFlowContentRequest = {
    /** The identifier of the Connect Customer instance. */
    instanceId: string;
    /** The identifier of the flow. */
    contactFlowId: string;
    body?: ContactFlowsContentRequest;
  };

  export class UpdateContactFlowContentError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidContactFlowException", InvalidContactFlowException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateContactFlowContentError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidContactFlowException",
        decode: { kind: "json", schema: invalidContactFlowExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateContactFlowModuleContentRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the flow module. */
    contactFlowModuleId: string;
    body?: ContactFlowModulesContentRequest;
  };

  export class UpdateContactFlowModuleContentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidContactFlowModuleException", InvalidContactFlowModuleException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateContactFlowModuleContentError> = [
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
        kind: "invalidContactFlowModuleException",
        decode: { kind: "json", schema: invalidContactFlowModuleExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateMetricContentRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The identifier of the metric to update. Adding the $SAVED qualifier will update the saved
     * version of the metric. Adding $LATEST or omitting a qualifier will update the published
     * version.
     */
    metricId: string;
    body?: MetricsDefinitionsContentRequest;
  };

  export class UpdateMetricContentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateMetricContentError> = [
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
