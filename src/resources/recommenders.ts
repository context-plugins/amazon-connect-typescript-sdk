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
  createRecommenderResponseSchema,
  type CreateRecommenderResponse,
} from "../models/create-recommender-response.js";
import {
  domainsRecommendersRequestUpdateRecommenderSchema,
  type DomainsRecommendersRequestUpdateRecommender,
} from "../models/domains-recommenders-request-update-recommender.js";
import {
  domainsRecommendersRequestSchema,
  type DomainsRecommendersRequest,
} from "../models/domains-recommenders-request.js";
import {
  getRecommenderResponseSchema,
  type GetRecommenderResponse,
} from "../models/get-recommender-response.js";
import {
  listRecommendersResponseSchema,
  type ListRecommendersResponse,
} from "../models/list-recommenders-response.js";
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
  updateRecommenderResponseSchema,
  type UpdateRecommenderResponse,
} from "../models/update-recommender-response.js";
import type { Servers } from "../servers.js";

export class Recommenders {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Recommender
   *
   * @remarks
   * Creates a recommender
   *
   * @returns Success
   *
   * @throws {@link Recommenders.CreateRecommenderError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRecommender(
    request: Recommenders.CreateRecommenderRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateRecommenderResponse, Recommenders.CreateRecommenderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/recommenders/{RecommenderName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "RecommenderName", value: request.recommenderName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsRecommendersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createRecommenderResponseSchema },
        errorFactory: Recommenders.CreateRecommenderError,
      },
      options,
    );
  }

  /**
   * Delete Recommender
   *
   * @remarks
   * Deletes a recommender.
   *
   * @returns Success
   *
   * @throws {@link Recommenders.DeleteRecommenderError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRecommender(
    request: Recommenders.DeleteRecommenderRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Recommenders.DeleteRecommenderError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/recommenders/{RecommenderName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "RecommenderName", value: request.recommenderName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Recommenders.DeleteRecommenderError,
      },
      options,
    );
  }

  /**
   * Get Recommender
   *
   * @remarks
   * Retrieves a recommender.
   *
   * @returns Success
   *
   * @throws {@link Recommenders.GetRecommenderError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRecommender(
    request: Recommenders.GetRecommenderRequest,
    options?: RequestOptions,
  ): ApiPromise<GetRecommenderResponse, Recommenders.GetRecommenderError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/recommenders/{RecommenderName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "RecommenderName", value: request.recommenderName, schema: s.string() },
        ],
        query: [
          {
            name: "training-metrics-count",
            value: request.trainingMetricsCount,
            schema: s.optional(s.int()),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getRecommenderResponseSchema },
        errorFactory: Recommenders.GetRecommenderError,
      },
      options,
    );
  }

  /**
   * List Recommenders
   *
   * @remarks
   * Returns a list of recommenders in the specified domain.
   *
   * @returns Success
   *
   * @throws {@link Recommenders.ListRecommendersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRecommenders(
    request: Recommenders.ListRecommendersRequest,
    options?: RequestOptions,
  ): ApiPromise<ListRecommendersResponse, Recommenders.ListRecommendersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/recommenders"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [
          { name: "max-results", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "next-token", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listRecommendersResponseSchema },
        errorFactory: Recommenders.ListRecommendersError,
      },
      options,
    );
  }

  /**
   * Update Recommender
   *
   * @remarks
   * Updates the properties of an existing recommender, allowing you to modify its configuration and
   * description.
   *
   * @returns Success
   *
   * @throws {@link Recommenders.UpdateRecommenderError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateRecommender(
    request: Recommenders.UpdateRecommenderRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateRecommenderResponse, Recommenders.UpdateRecommenderError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/recommenders/{RecommenderName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "RecommenderName", value: request.recommenderName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsRecommendersRequestUpdateRecommenderSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateRecommenderResponseSchema },
        errorFactory: Recommenders.UpdateRecommenderError,
      },
      options,
    );
  }
}

export namespace Recommenders {
  export type CreateRecommenderRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The name of the recommender. */
    recommenderName: string;
    body?: DomainsRecommendersRequest;
  };

  export class CreateRecommenderError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRecommenderError> = [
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

  export type DeleteRecommenderRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The recommender name. */
    recommenderName: string;
  };

  export class DeleteRecommenderError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRecommenderError> = [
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

  export type GetRecommenderRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The name of the recommender. */
    recommenderName: string;
    /** The number of training metrics to retrieve for the recommender. */
    trainingMetricsCount?: number;
  };

  export class GetRecommenderError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRecommenderError> = [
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

  export type ListRecommendersRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The maximum number of recommenders to return in the response. The default value is 100. */
    maxResults?: number;
    /**
     * A token received from a previous ListRecommenders call to retrieve the next page of results.
     */
    nextToken?: string;
  };

  export class ListRecommendersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRecommendersError> = [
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

  export type UpdateRecommenderRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The name of the recommender to update. */
    recommenderName: string;
    body?: DomainsRecommendersRequestUpdateRecommender;
  };

  export class UpdateRecommenderError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRecommenderError> = [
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
