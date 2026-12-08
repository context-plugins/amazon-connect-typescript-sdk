import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonConnectServiceWatchlistApiSchema,
  type XAmzTargetAmazonConnectServiceWatchlistApi,
} from "../models/xamz-target-amazon-connect-service-watchlist-api.js";
import {
  xAmzTargetDeleteWatchlistSchema,
  type XAmzTargetDeleteWatchlist,
} from "../models/xamz-target-delete-watchlist.js";
import {
  xAmzTargetDescribeWatchlistSchema,
  type XAmzTargetDescribeWatchlist,
} from "../models/xamz-target-describe-watchlist.js";
import {
  xAmzTargetListWatchlistsSchema,
  type XAmzTargetListWatchlists,
} from "../models/xamz-target-list-watchlists.js";
import {
  xAmzTargetUpdateWatchlistSchema,
  type XAmzTargetUpdateWatchlist,
} from "../models/xamz-target-update-watchlist.js";
import type { Servers } from "../servers.js";

export class WatchlistApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Watchlist
   *
   * @remarks
   * Creates a watchlist that fraudsters can be a part of.
   *
   * @returns Success
   *
   * @throws {@link WatchlistApi.CreateWatchlistError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createWatchlist(
    request: WatchlistApi.CreateWatchlistRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, WatchlistApi.CreateWatchlistError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#CreateWatchlist"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonConnectServiceWatchlistApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: WatchlistApi.CreateWatchlistError,
      },
      options,
    );
  }

  /**
   * Delete Watchlist
   *
   * @remarks
   * Deletes the specified watchlist from Voice ID. This API throws an exception when there are
   * fraudsters in the watchlist that you are trying to delete. You must delete the fraudsters, and
   * then delete the watchlist. Every domain has a default watchlist which cannot be deleted.
   *
   * @returns Success
   *
   * @throws {@link WatchlistApi.DeleteWatchlistError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteWatchlist(
    request: WatchlistApi.DeleteWatchlistRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, WatchlistApi.DeleteWatchlistError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#DeleteWatchlist"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteWatchlistSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: WatchlistApi.DeleteWatchlistError,
      },
      options,
    );
  }

  /**
   * Describe Watchlist
   *
   * @remarks
   * Describes the specified watchlist.
   *
   * @returns Success
   *
   * @throws {@link WatchlistApi.DescribeWatchlistError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeWatchlist(
    request: WatchlistApi.DescribeWatchlistRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, WatchlistApi.DescribeWatchlistError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#DescribeWatchlist"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeWatchlistSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: WatchlistApi.DescribeWatchlistError,
      },
      options,
    );
  }

  /**
   * List Watchlists
   *
   * @remarks
   * Lists all watchlists in a specified domain.
   *
   * @returns Success
   *
   * @throws {@link WatchlistApi.ListWatchlistsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listWatchlists(
    request: WatchlistApi.ListWatchlistsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, WatchlistApi.ListWatchlistsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#ListWatchlists"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListWatchlistsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: WatchlistApi.ListWatchlistsError,
      },
      options,
    );
  }

  /**
   * Update Watchlist
   *
   * @remarks
   * Updates the specified watchlist. Every domain has a default watchlist which cannot be updated.
   *
   * @returns Success
   *
   * @throws {@link WatchlistApi.UpdateWatchlistError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateWatchlist(
    request: WatchlistApi.UpdateWatchlistRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, WatchlistApi.UpdateWatchlistError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#UpdateWatchlist"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateWatchlistSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: WatchlistApi.UpdateWatchlistError,
      },
      options,
    );
  }
}

export namespace WatchlistApi {
  export type CreateWatchlistRequestParams = {
    xAmzTarget: XAmzTargetAmazonConnectServiceWatchlistApi;
  };

  export class CreateWatchlistError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateWatchlistError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteWatchlistRequestParams = {
    xAmzTarget: XAmzTargetDeleteWatchlist;
  };

  export class DeleteWatchlistError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteWatchlistError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeWatchlistRequestParams = {
    xAmzTarget: XAmzTargetDescribeWatchlist;
  };

  export class DescribeWatchlistError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeWatchlistError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListWatchlistsRequestParams = {
    xAmzTarget: XAmzTargetListWatchlists;
  };

  export class ListWatchlistsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListWatchlistsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateWatchlistRequestParams = {
    xAmzTarget: XAmzTargetUpdateWatchlist;
  };

  export class UpdateWatchlistError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateWatchlistError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
