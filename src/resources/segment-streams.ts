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
  disassociateStreamForSegmentsResponseSchema,
  type DisassociateStreamForSegmentsResponse,
} from "../models/disassociate-stream-for-segments-response.js";
import {
  domainsSegmentStreamsRequestSchema,
  type DomainsSegmentStreamsRequest,
} from "../models/domains-segment-streams-request.js";
import {
  getStreamForSegmentsResponseSchema,
  type GetStreamForSegmentsResponse,
} from "../models/get-stream-for-segments-response.js";
import {
  profileInternalServerExceptionSchema,
  type ProfileInternalServerException,
} from "../models/profile-internal-server-exception.js";
import {
  profileResourceNotFoundExceptionSchema,
  type ProfileResourceNotFoundException,
} from "../models/profile-resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class SegmentStreams {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Stream For Segments
   *
   * @remarks
   * Associates an Amazon Kinesis data stream to receive segment membership events for a given
   * domain. This is a domain-level configuration that applies to all segment subscriptions within
   * the domain. A domain can have only one associated stream at a time.
   *
   * @returns Success
   *
   * @throws {@link SegmentStreams.AssociateStreamForSegmentsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateStreamForSegments(
    request: SegmentStreams.AssociateStreamForSegmentsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, SegmentStreams.AssociateStreamForSegmentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/segment-streams"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsSegmentStreamsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: SegmentStreams.AssociateStreamForSegmentsError,
      },
      options,
    );
  }

  /**
   * Disassociate Stream For Segments
   *
   * @remarks
   * Disassociates the Amazon Kinesis data stream configured for segment membership events. All
   * active segment subscriptions delivering events to this stream are eventually stopped.
   *
   * @returns Success
   *
   * @throws {@link SegmentStreams.DisassociateStreamForSegmentsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateStreamForSegments(
    request: SegmentStreams.DisassociateStreamForSegmentsRequest,
    options?: RequestOptions,
  ): ApiPromise<DisassociateStreamForSegmentsResponse, SegmentStreams.DisassociateStreamForSegmentsError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/segment-streams"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: disassociateStreamForSegmentsResponseSchema },
        errorFactory: SegmentStreams.DisassociateStreamForSegmentsError,
      },
      options,
    );
  }

  /**
   * Get Stream For Segments
   *
   * @remarks
   * Returns information about the segment membership event stream configured for a specific domain,
   * including the stream state and associated segments.
   *
   * @returns Success
   *
   * @throws {@link SegmentStreams.GetStreamForSegmentsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getStreamForSegments(
    request: SegmentStreams.GetStreamForSegmentsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetStreamForSegmentsResponse, SegmentStreams.GetStreamForSegmentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/segment-streams"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getStreamForSegmentsResponseSchema },
        errorFactory: SegmentStreams.GetStreamForSegmentsError,
      },
      options,
    );
  }
}

export namespace SegmentStreams {
  export type AssociateStreamForSegmentsRequest = {
    /** The unique name of the domain. */
    domainName: string;
    body?: DomainsSegmentStreamsRequest;
  };

  export class AssociateStreamForSegmentsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateStreamForSegmentsError> = [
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

  export type DisassociateStreamForSegmentsRequest = {
    /** The unique name of the domain. */
    domainName: string;
  };

  export class DisassociateStreamForSegmentsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateStreamForSegmentsError> = [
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

  export type GetStreamForSegmentsRequest = {
    /** The unique name of the domain. */
    domainName: string;
  };

  export class GetStreamForSegmentsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStreamForSegmentsError> = [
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
