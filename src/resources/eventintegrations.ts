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
  appIntegrationsInvalidRequestExceptionSchema,
  type AppIntegrationsInvalidRequestException,
} from "../models/app-integrations-invalid-request-exception.js";
import {
  appIntegrationsResourceNotFoundExceptionSchema,
  type AppIntegrationsResourceNotFoundException,
} from "../models/app-integrations-resource-not-found-exception.js";
import {
  createEventIntegrationResponseSchema,
  type CreateEventIntegrationResponse,
} from "../models/create-event-integration-response.js";
import {
  duplicateResourceExceptionSchema,
  type DuplicateResourceException,
} from "../models/duplicate-resource-exception.js";
import {
  eventIntegrationsRequestUpdateEventIntegrationSchema,
  type EventIntegrationsRequestUpdateEventIntegration,
} from "../models/event-integrations-request-update-event-integration.js";
import {
  eventIntegrationsRequestSchema,
  type EventIntegrationsRequest,
} from "../models/event-integrations-request.js";
import {
  getEventIntegrationResponseSchema,
  type GetEventIntegrationResponse,
} from "../models/get-event-integration-response.js";
import { internalServiceErrorSchema, type InternalServiceError } from "../models/internal-service-error.js";
import {
  listEventIntegrationsResponseSchema,
  type ListEventIntegrationsResponse,
} from "../models/list-event-integrations-response.js";
import {
  resourceQuotaExceededExceptionSchema,
  type ResourceQuotaExceededException,
} from "../models/resource-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class Eventintegrations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Event Integration
   *
   * @remarks
   * Creates an EventIntegration, given a specified name, description, and a reference to an Amazon
   * EventBridge bus in your account and a partner event source that pushes events to that bus. No
   * objects are created in the your account, only metadata that is persisted on the
   * EventIntegration control plane.
   *
   * @returns Success
   *
   * @throws {@link Eventintegrations.CreateEventIntegrationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createEventIntegration(
    request: Eventintegrations.CreateEventIntegrationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateEventIntegrationResponse, Eventintegrations.CreateEventIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceApplicationsApi("/eventIntegrations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => eventIntegrationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createEventIntegrationResponseSchema },
        errorFactory: Eventintegrations.CreateEventIntegrationError,
      },
      options,
    );
  }

  /**
   * Delete Event Integration
   *
   * @remarks
   * Deletes the specified existing event integration. If the event integration is associated with
   * clients, the request is rejected.
   *
   * @returns Success
   *
   * @throws {@link Eventintegrations.DeleteEventIntegrationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteEventIntegration(
    request: Eventintegrations.DeleteEventIntegrationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Eventintegrations.DeleteEventIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonConnectServiceApplicationsApi("/eventIntegrations/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Eventintegrations.DeleteEventIntegrationError,
      },
      options,
    );
  }

  /**
   * Get Event Integration
   *
   * @remarks
   * Returns information about the event integration.
   *
   * @returns Success
   *
   * @throws {@link Eventintegrations.GetEventIntegrationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getEventIntegration(
    request: Eventintegrations.GetEventIntegrationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetEventIntegrationResponse, Eventintegrations.GetEventIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonConnectServiceApplicationsApi("/eventIntegrations/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getEventIntegrationResponseSchema },
        errorFactory: Eventintegrations.GetEventIntegrationError,
      },
      options,
    );
  }

  /**
   * List Event Integrations
   *
   * @remarks
   * Returns a paginated list of event integrations in the account.
   *
   * @returns Success
   *
   * @throws {@link Eventintegrations.ListEventIntegrationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEventIntegrations(
    request: Eventintegrations.ListEventIntegrationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListEventIntegrationsResponse, Eventintegrations.ListEventIntegrationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonConnectServiceApplicationsApi("/eventIntegrations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listEventIntegrationsResponseSchema },
        errorFactory: Eventintegrations.ListEventIntegrationsError,
      },
      options,
    );
  }

  /**
   * Update Event Integration
   *
   * @remarks
   * Updates the description of an event integration.
   *
   * @returns Success
   *
   * @throws {@link Eventintegrations.UpdateEventIntegrationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateEventIntegration(
    request: Eventintegrations.UpdateEventIntegrationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Eventintegrations.UpdateEventIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAmazonConnectServiceApplicationsApi("/eventIntegrations/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Name", value: request.name, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => eventIntegrationsRequestUpdateEventIntegrationSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Eventintegrations.UpdateEventIntegrationError,
      },
      options,
    );
  }
}

export namespace Eventintegrations {
  export type CreateEventIntegrationRequest = {
    body?: EventIntegrationsRequest;
  };

  export class CreateEventIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"duplicateResourceException", DuplicateResourceException>
      | Declared<"internalServiceError", InternalServiceError>
      | Declared<"appIntegrationsInvalidRequestException", AppIntegrationsInvalidRequestException>
      | Declared<"resourceQuotaExceededException", ResourceQuotaExceededException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateEventIntegrationError> = [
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
      { on: 500, kind: "internalServiceError", decode: { kind: "json", schema: internalServiceErrorSchema } },
      {
        on: 400,
        kind: "appIntegrationsInvalidRequestException",
        decode: { kind: "json", schema: appIntegrationsInvalidRequestExceptionSchema },
      },
      {
        on: 429,
        kind: "resourceQuotaExceededException",
        decode: { kind: "json", schema: resourceQuotaExceededExceptionSchema },
      },
    ];
  }

  export type DeleteEventIntegrationRequest = {
    /** The name of the event integration. */
    name: string;
  };

  export class DeleteEventIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceError", InternalServiceError>
      | Declared<"appIntegrationsInvalidRequestException", AppIntegrationsInvalidRequestException>
      | Declared<"appIntegrationsResourceNotFoundException", AppIntegrationsResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEventIntegrationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 500, kind: "internalServiceError", decode: { kind: "json", schema: internalServiceErrorSchema } },
      {
        on: 400,
        kind: "appIntegrationsInvalidRequestException",
        decode: { kind: "json", schema: appIntegrationsInvalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "appIntegrationsResourceNotFoundException",
        decode: { kind: "json", schema: appIntegrationsResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetEventIntegrationRequest = {
    /** The name of the event integration. */
    name: string;
  };

  export class GetEventIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceError", InternalServiceError>
      | Declared<"appIntegrationsInvalidRequestException", AppIntegrationsInvalidRequestException>
      | Declared<"appIntegrationsResourceNotFoundException", AppIntegrationsResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEventIntegrationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 500, kind: "internalServiceError", decode: { kind: "json", schema: internalServiceErrorSchema } },
      {
        on: 400,
        kind: "appIntegrationsInvalidRequestException",
        decode: { kind: "json", schema: appIntegrationsInvalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "appIntegrationsResourceNotFoundException",
        decode: { kind: "json", schema: appIntegrationsResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListEventIntegrationsRequest = {
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListEventIntegrationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceError", InternalServiceError>
      | Declared<"appIntegrationsInvalidRequestException", AppIntegrationsInvalidRequestException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEventIntegrationsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 500, kind: "internalServiceError", decode: { kind: "json", schema: internalServiceErrorSchema } },
      {
        on: 400,
        kind: "appIntegrationsInvalidRequestException",
        decode: { kind: "json", schema: appIntegrationsInvalidRequestExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateEventIntegrationRequest = {
    /** The name of the event integration. */
    name: string;
    body?: EventIntegrationsRequestUpdateEventIntegration;
  };

  export class UpdateEventIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceError", InternalServiceError>
      | Declared<"appIntegrationsInvalidRequestException", AppIntegrationsInvalidRequestException>
      | Declared<"appIntegrationsResourceNotFoundException", AppIntegrationsResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEventIntegrationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 500, kind: "internalServiceError", decode: { kind: "json", schema: internalServiceErrorSchema } },
      {
        on: 400,
        kind: "appIntegrationsInvalidRequestException",
        decode: { kind: "json", schema: appIntegrationsInvalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "appIntegrationsResourceNotFoundException",
        decode: { kind: "json", schema: appIntegrationsResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }
}
