import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonConnectServiceSpeakerApiSchema,
  type XAmzTargetAmazonConnectServiceSpeakerApi,
} from "../models/xamz-target-amazon-connect-service-speaker-api.js";
import {
  xAmzTargetDescribeSpeakerSchema,
  type XAmzTargetDescribeSpeaker,
} from "../models/xamz-target-describe-speaker.js";
import {
  xAmzTargetListSpeakersSchema,
  type XAmzTargetListSpeakers,
} from "../models/xamz-target-list-speakers.js";
import type { Servers } from "../servers.js";

export class SpeakerApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Speaker
   *
   * @remarks
   * Deletes the specified speaker from Voice ID.
   *
   * @returns Success
   *
   * @throws {@link SpeakerApi.DeleteSpeakerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSpeaker(
    request: SpeakerApi.DeleteSpeakerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SpeakerApi.DeleteSpeakerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#DeleteSpeaker"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonConnectServiceSpeakerApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SpeakerApi.DeleteSpeakerError,
      },
      options,
    );
  }

  /**
   * Describe Speaker
   *
   * @remarks
   * Describes the specified speaker.
   *
   * @returns Success
   *
   * @throws {@link SpeakerApi.DescribeSpeakerError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeSpeaker(
    request: SpeakerApi.DescribeSpeakerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SpeakerApi.DescribeSpeakerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#DescribeSpeaker"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeSpeakerSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SpeakerApi.DescribeSpeakerError,
      },
      options,
    );
  }

  /**
   * List Speakers
   *
   * @remarks
   * Lists all speakers in a specified domain.
   *
   * @returns Success
   *
   * @throws {@link SpeakerApi.ListSpeakersError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSpeakers(
    request: SpeakerApi.ListSpeakersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SpeakerApi.ListSpeakersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#ListSpeakers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListSpeakersSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SpeakerApi.ListSpeakersError,
      },
      options,
    );
  }
}

export namespace SpeakerApi {
  export type DeleteSpeakerRequestParams = {
    xAmzTarget: XAmzTargetAmazonConnectServiceSpeakerApi;
  };

  export class DeleteSpeakerError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSpeakerError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeSpeakerRequestParams = {
    xAmzTarget: XAmzTargetDescribeSpeaker;
  };

  export class DescribeSpeakerError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeSpeakerError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListSpeakersRequestParams = {
    xAmzTarget: XAmzTargetListSpeakers;
  };

  export class ListSpeakersError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSpeakersError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
