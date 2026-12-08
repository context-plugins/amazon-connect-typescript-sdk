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
  deleteSegmentSubscriptionResponseSchema,
  type DeleteSegmentSubscriptionResponse,
} from "../models/delete-segment-subscription-response.js";
import {
  domainsSegmentDefinitionsSubscriptionsRequestSchema,
  type DomainsSegmentDefinitionsSubscriptionsRequest,
} from "../models/domains-segment-definitions-subscriptions-request.js";
import {
  getSegmentSubscriptionResponseSchema,
  type GetSegmentSubscriptionResponse,
} from "../models/get-segment-subscription-response.js";
import {
  profileInternalServerExceptionSchema,
  type ProfileInternalServerException,
} from "../models/profile-internal-server-exception.js";
import {
  profileResourceNotFoundExceptionSchema,
  type ProfileResourceNotFoundException,
} from "../models/profile-resource-not-found-exception.js";
import {
  putSegmentSubscriptionResponseSchema,
  type PutSegmentSubscriptionResponse,
} from "../models/put-segment-subscription-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class Subscriptions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Segment Subscription
   *
   * @remarks
   * Deletes a segment subscription for membership events. All active event notifications for this
   * segment are stopped.
   *
   * @returns Success
   *
   * @throws {@link Subscriptions.DeleteSegmentSubscriptionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSegmentSubscription(
    request: Subscriptions.DeleteSegmentSubscriptionRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteSegmentSubscriptionResponse, Subscriptions.DeleteSegmentSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/segment-definitions/{SegmentDefinitionName}/subscriptions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "SegmentDefinitionName", value: request.segmentDefinitionName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteSegmentSubscriptionResponseSchema },
        errorFactory: Subscriptions.DeleteSegmentSubscriptionError,
      },
      options,
    );
  }

  /**
   * Get Segment Subscription
   *
   * @remarks
   * Returns the current subscription configuration, execution schedule, and status for segment
   * membership events.
   *
   * @returns Success
   *
   * @throws {@link Subscriptions.GetSegmentSubscriptionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSegmentSubscription(
    request: Subscriptions.GetSegmentSubscriptionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSegmentSubscriptionResponse, Subscriptions.GetSegmentSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/segment-definitions/{SegmentDefinitionName}/subscriptions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "SegmentDefinitionName", value: request.segmentDefinitionName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSegmentSubscriptionResponseSchema },
        errorFactory: Subscriptions.GetSegmentSubscriptionError,
      },
      options,
    );
  }

  /**
   * Put Segment Subscription
   *
   * @remarks
   * Creates or updates a segment subscription for membership events. When a subscription is
   * created, an initial snapshot is taken and the system begins monitoring for membership changes.
   * You can optionally set a schedule configuration interval to control how often membership
   * snapshots are run. The interval can be from 1 to 24 hours. If not set, the interval defaults to
   * 24 hours. Scheduled snapshots run on a best-effort basis. If a scheduled snapshot takes longer
   * than the configured interval, the next scheduled run does not start until the in-progress
   * snapshot completes, so a run might be delayed or skipped and is not guaranteed to occur at
   * exactly the requested time. For Classic segments, membership events are generated from these
   * scheduled snapshots and also in near real-time as profile attribute changes occur. For SQL
   * segments, membership events are generated only from the scheduled snapshots.
   *
   * @returns Success
   *
   * @throws {@link Subscriptions.PutSegmentSubscriptionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putSegmentSubscription(
    request: Subscriptions.PutSegmentSubscriptionRequest,
    options?: RequestOptions,
  ): ApiPromise<PutSegmentSubscriptionResponse, Subscriptions.PutSegmentSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/segment-definitions/{SegmentDefinitionName}/subscriptions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "SegmentDefinitionName", value: request.segmentDefinitionName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsSegmentDefinitionsSubscriptionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putSegmentSubscriptionResponseSchema },
        errorFactory: Subscriptions.PutSegmentSubscriptionError,
      },
      options,
    );
  }
}

export namespace Subscriptions {
  export type DeleteSegmentSubscriptionRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The unique name of the segment definition. */
    segmentDefinitionName: string;
  };

  export class DeleteSegmentSubscriptionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSegmentSubscriptionError> = [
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

  export type GetSegmentSubscriptionRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The unique name of the segment definition. */
    segmentDefinitionName: string;
  };

  export class GetSegmentSubscriptionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSegmentSubscriptionError> = [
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

  export type PutSegmentSubscriptionRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The unique name of the segment definition. */
    segmentDefinitionName: string;
    body?: DomainsSegmentDefinitionsSubscriptionsRequest;
  };

  export class PutSegmentSubscriptionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutSegmentSubscriptionError> = [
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
