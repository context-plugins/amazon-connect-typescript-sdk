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
  createRecommenderFilterResponseSchema,
  type CreateRecommenderFilterResponse,
} from "../models/create-recommender-filter-response.js";
import {
  deleteRecommenderFilterResponseSchema,
  type DeleteRecommenderFilterResponse,
} from "../models/delete-recommender-filter-response.js";
import {
  domainsRecommenderFiltersRequestSchema,
  type DomainsRecommenderFiltersRequest,
} from "../models/domains-recommender-filters-request.js";
import {
  getRecommenderFilterResponseSchema,
  type GetRecommenderFilterResponse,
} from "../models/get-recommender-filter-response.js";
import {
  listRecommenderFiltersResponseSchema,
  type ListRecommenderFiltersResponse,
} from "../models/list-recommender-filters-response.js";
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

export class RecommenderFilters {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Recommender Filter
   *
   * @remarks
   * Creates a recommender filter. A recommender filter specifies which items to include or exclude
   * from recommendations.
   *
   * @returns Success
   *
   * @throws {@link RecommenderFilters.CreateRecommenderFilterError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRecommenderFilter(
    request: RecommenderFilters.CreateRecommenderFilterRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateRecommenderFilterResponse, RecommenderFilters.CreateRecommenderFilterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/recommender-filters/{RecommenderFilterName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "RecommenderFilterName", value: request.recommenderFilterName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsRecommenderFiltersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createRecommenderFilterResponseSchema },
        errorFactory: RecommenderFilters.CreateRecommenderFilterError,
      },
      options,
    );
  }

  /**
   * Delete Recommender Filter
   *
   * @remarks
   * Deletes a recommender filter from a domain.
   *
   * @returns Success
   *
   * @throws {@link RecommenderFilters.DeleteRecommenderFilterError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRecommenderFilter(
    request: RecommenderFilters.DeleteRecommenderFilterRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteRecommenderFilterResponse, RecommenderFilters.DeleteRecommenderFilterError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/recommender-filters/{RecommenderFilterName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "RecommenderFilterName", value: request.recommenderFilterName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteRecommenderFilterResponseSchema },
        errorFactory: RecommenderFilters.DeleteRecommenderFilterError,
      },
      options,
    );
  }

  /**
   * Get Recommender Filter
   *
   * @remarks
   * Retrieves information about a specific recommender filter in a domain.
   *
   * @returns Success
   *
   * @throws {@link RecommenderFilters.GetRecommenderFilterError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRecommenderFilter(
    request: RecommenderFilters.GetRecommenderFilterRequest,
    options?: RequestOptions,
  ): ApiPromise<GetRecommenderFilterResponse, RecommenderFilters.GetRecommenderFilterError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/recommender-filters/{RecommenderFilterName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "RecommenderFilterName", value: request.recommenderFilterName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getRecommenderFilterResponseSchema },
        errorFactory: RecommenderFilters.GetRecommenderFilterError,
      },
      options,
    );
  }

  /**
   * List Recommender Filters
   *
   * @remarks
   * Returns a list of recommender filters in the specified domain.
   *
   * @returns Success
   *
   * @throws {@link RecommenderFilters.ListRecommenderFiltersError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRecommenderFilters(
    request: RecommenderFilters.ListRecommenderFiltersRequest,
    options?: RequestOptions,
  ): ApiPromise<ListRecommenderFiltersResponse, RecommenderFilters.ListRecommenderFiltersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/recommender-filters"),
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
        success: { kind: "json", schema: listRecommenderFiltersResponseSchema },
        errorFactory: RecommenderFilters.ListRecommenderFiltersError,
      },
      options,
    );
  }
}

export namespace RecommenderFilters {
  export type CreateRecommenderFilterRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The name of the recommender filter. The name must be unique within the domain. */
    recommenderFilterName: string;
    body?: DomainsRecommenderFiltersRequest;
  };

  export class CreateRecommenderFilterError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRecommenderFilterError> = [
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

  export type DeleteRecommenderFilterRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The name of the recommender filter to delete. */
    recommenderFilterName: string;
  };

  export class DeleteRecommenderFilterError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRecommenderFilterError> = [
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

  export type GetRecommenderFilterRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The name of the recommender filter to retrieve. */
    recommenderFilterName: string;
  };

  export class GetRecommenderFilterError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRecommenderFilterError> = [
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

  export type ListRecommenderFiltersRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /**
     * The maximum number of recommender filters to return in the response. The default value is
     * 100.
     */
    maxResults?: number;
    /**
     * A token received from a previous ListRecommenderFilters call to retrieve the next page of
     * results.
     */
    nextToken?: string;
  };

  export class ListRecommenderFiltersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRecommenderFiltersError> = [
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
