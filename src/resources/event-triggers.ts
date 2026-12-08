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
  createEventTriggerResponseSchema,
  type CreateEventTriggerResponse,
} from "../models/create-event-trigger-response.js";
import {
  deleteEventTriggerResponseSchema,
  type DeleteEventTriggerResponse,
} from "../models/delete-event-trigger-response.js";
import {
  domainsEventTriggersRequestUpdateEventTriggerSchema,
  type DomainsEventTriggersRequestUpdateEventTrigger,
} from "../models/domains-event-triggers-request-update-event-trigger.js";
import {
  domainsEventTriggersRequestSchema,
  type DomainsEventTriggersRequest,
} from "../models/domains-event-triggers-request.js";
import {
  getEventTriggerResponseSchema,
  type GetEventTriggerResponse,
} from "../models/get-event-trigger-response.js";
import {
  listEventTriggersResponseSchema,
  type ListEventTriggersResponse,
} from "../models/list-event-triggers-response.js";
import {
  profileInternalServerExceptionSchema,
  type ProfileInternalServerException,
} from "../models/profile-internal-server-exception.js";
import {
  profileResourceNotFoundExceptionSchema,
  type ProfileResourceNotFoundException,
} from "../models/profile-resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateEventTriggerResponseSchema,
  type UpdateEventTriggerResponse,
} from "../models/update-event-trigger-response.js";
import type { Servers } from "../servers.js";

export class EventTriggers {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Event Trigger
   *
   * @remarks
   * Creates an event trigger, which specifies the rules when to perform action based on customer's
   * ingested data. Each event stream can be associated with only one integration in the same region
   * and AWS account as the event stream.
   *
   * @returns Success
   *
   * @throws {@link EventTriggers.CreateEventTriggerError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createEventTrigger(
    request: EventTriggers.CreateEventTriggerRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateEventTriggerResponse, EventTriggers.CreateEventTriggerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/event-triggers/{EventTriggerName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "EventTriggerName", value: request.eventTriggerName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsEventTriggersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createEventTriggerResponseSchema },
        errorFactory: EventTriggers.CreateEventTriggerError,
      },
      options,
    );
  }

  /**
   * Delete Event Trigger
   *
   * @remarks
   * Disable and deletes the Event Trigger. You cannot delete an Event Trigger with an active
   * Integration associated.
   *
   * @returns Success
   *
   * @throws {@link EventTriggers.DeleteEventTriggerError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteEventTrigger(
    request: EventTriggers.DeleteEventTriggerRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteEventTriggerResponse, EventTriggers.DeleteEventTriggerError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/event-triggers/{EventTriggerName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "EventTriggerName", value: request.eventTriggerName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteEventTriggerResponseSchema },
        errorFactory: EventTriggers.DeleteEventTriggerError,
      },
      options,
    );
  }

  /**
   * Get Event Trigger
   *
   * @remarks
   * Get a specific Event Trigger from the domain.
   *
   * @returns Success
   *
   * @throws {@link EventTriggers.GetEventTriggerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getEventTrigger(
    request: EventTriggers.GetEventTriggerRequest,
    options?: RequestOptions,
  ): ApiPromise<GetEventTriggerResponse, EventTriggers.GetEventTriggerError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/event-triggers/{EventTriggerName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "EventTriggerName", value: request.eventTriggerName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getEventTriggerResponseSchema },
        errorFactory: EventTriggers.GetEventTriggerError,
      },
      options,
    );
  }

  /**
   * List Event Triggers
   *
   * @remarks
   * List all Event Triggers under a domain.
   *
   * @returns Success
   *
   * @throws {@link EventTriggers.ListEventTriggersError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEventTriggers(
    request: EventTriggers.ListEventTriggersRequest,
    options?: RequestOptions,
  ): ApiPromise<ListEventTriggersResponse, EventTriggers.ListEventTriggersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/event-triggers"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [
          { name: "next-token", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "max-results", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listEventTriggersResponseSchema },
        errorFactory: EventTriggers.ListEventTriggersError,
      },
      options,
    );
  }

  /**
   * Update Event Trigger
   *
   * @remarks
   * Update the properties of an Event Trigger.
   *
   * @returns Success
   *
   * @throws {@link EventTriggers.UpdateEventTriggerError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateEventTrigger(
    request: EventTriggers.UpdateEventTriggerRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateEventTriggerResponse, EventTriggers.UpdateEventTriggerError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/event-triggers/{EventTriggerName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "EventTriggerName", value: request.eventTriggerName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsEventTriggersRequestUpdateEventTriggerSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateEventTriggerResponseSchema },
        errorFactory: EventTriggers.UpdateEventTriggerError,
      },
      options,
    );
  }
}

export namespace EventTriggers {
  export type CreateEventTriggerRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The unique name of the event trigger. */
    eventTriggerName: string;
    body?: DomainsEventTriggersRequest;
  };

  export class CreateEventTriggerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateEventTriggerError> = [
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

  export type DeleteEventTriggerRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The unique name of the event trigger. */
    eventTriggerName: string;
  };

  export class DeleteEventTriggerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEventTriggerError> = [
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

  export type GetEventTriggerRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The unique name of the event trigger. */
    eventTriggerName: string;
  };

  export class GetEventTriggerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEventTriggerError> = [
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

  export type ListEventTriggersRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The pagination token to use with ListEventTriggers. */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListEventTriggersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEventTriggersError> = [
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

  export type UpdateEventTriggerRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The unique name of the event trigger. */
    eventTriggerName: string;
    body?: DomainsEventTriggersRequestUpdateEventTrigger;
  };

  export class UpdateEventTriggerError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEventTriggerError> = [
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
}
