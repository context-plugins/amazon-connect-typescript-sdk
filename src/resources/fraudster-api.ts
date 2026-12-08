import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonConnectServiceFraudsterApiSchema,
  type XAmzTargetAmazonConnectServiceFraudsterApi,
} from "../models/xamz-target-amazon-connect-service-fraudster-api.js";
import {
  xAmzTargetDeleteFraudsterSchema,
  type XAmzTargetDeleteFraudster,
} from "../models/xamz-target-delete-fraudster.js";
import {
  xAmzTargetDescribeFraudsterSchema,
  type XAmzTargetDescribeFraudster,
} from "../models/xamz-target-describe-fraudster.js";
import {
  xAmzTargetDisassociateFraudsterSchema,
  type XAmzTargetDisassociateFraudster,
} from "../models/xamz-target-disassociate-fraudster.js";
import {
  xAmzTargetListFraudstersSchema,
  type XAmzTargetListFraudsters,
} from "../models/xamz-target-list-fraudsters.js";
import type { Servers } from "../servers.js";

export class FraudsterApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Fraudster
   *
   * @remarks
   * Associates the fraudsters with the watchlist specified in the same domain.
   *
   * @returns Success
   *
   * @throws {@link FraudsterApi.AssociateFraudsterError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associateFraudster(
    request: FraudsterApi.AssociateFraudsterRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, FraudsterApi.AssociateFraudsterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#AssociateFraudster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonConnectServiceFraudsterApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: FraudsterApi.AssociateFraudsterError,
      },
      options,
    );
  }

  /**
   * Delete Fraudster
   *
   * @remarks
   * Deletes the specified fraudster from Voice ID. This action disassociates the fraudster from any
   * watchlists it is a part of.
   *
   * @returns Success
   *
   * @throws {@link FraudsterApi.DeleteFraudsterError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteFraudster(
    request: FraudsterApi.DeleteFraudsterRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, FraudsterApi.DeleteFraudsterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#DeleteFraudster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteFraudsterSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: FraudsterApi.DeleteFraudsterError,
      },
      options,
    );
  }

  /**
   * Describe Fraudster
   *
   * @remarks
   * Describes the specified fraudster.
   *
   * @returns Success
   *
   * @throws {@link FraudsterApi.DescribeFraudsterError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFraudster(
    request: FraudsterApi.DescribeFraudsterRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, FraudsterApi.DescribeFraudsterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#DescribeFraudster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeFraudsterSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: FraudsterApi.DescribeFraudsterError,
      },
      options,
    );
  }

  /**
   * Disassociate Fraudster
   *
   * @remarks
   * Disassociates the fraudsters from the watchlist specified. Voice ID always expects a fraudster
   * to be a part of at least one watchlist. If you try to disassociate a fraudster from its only
   * watchlist, a ValidationException is thrown.
   *
   * @returns Success
   *
   * @throws {@link FraudsterApi.DisassociateFraudsterError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociateFraudster(
    request: FraudsterApi.DisassociateFraudsterRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, FraudsterApi.DisassociateFraudsterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#DisassociateFraudster"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDisassociateFraudsterSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: FraudsterApi.DisassociateFraudsterError,
      },
      options,
    );
  }

  /**
   * List Fraudsters
   *
   * @remarks
   * Lists all fraudsters in a specified watchlist or domain.
   *
   * @returns Success
   *
   * @throws {@link FraudsterApi.ListFraudstersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listFraudsters(
    request: FraudsterApi.ListFraudstersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, FraudsterApi.ListFraudstersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#ListFraudsters"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListFraudstersSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: FraudsterApi.ListFraudstersError,
      },
      options,
    );
  }
}

export namespace FraudsterApi {
  export type AssociateFraudsterRequestParams = {
    xAmzTarget: XAmzTargetAmazonConnectServiceFraudsterApi;
  };

  export class AssociateFraudsterError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateFraudsterError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteFraudsterRequestParams = {
    xAmzTarget: XAmzTargetDeleteFraudster;
  };

  export class DeleteFraudsterError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFraudsterError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeFraudsterRequestParams = {
    xAmzTarget: XAmzTargetDescribeFraudster;
  };

  export class DescribeFraudsterError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFraudsterError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DisassociateFraudsterRequestParams = {
    xAmzTarget: XAmzTargetDisassociateFraudster;
  };

  export class DisassociateFraudsterError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateFraudsterError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListFraudstersRequestParams = {
    xAmzTarget: XAmzTargetListFraudsters;
  };

  export class ListFraudstersError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFraudstersError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
