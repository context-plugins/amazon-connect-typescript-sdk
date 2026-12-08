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
  createRecommenderSchemaResponseSchema,
  type CreateRecommenderSchemaResponse,
} from "../models/create-recommender-schema-response.js";
import {
  domainsRecommenderSchemasRequestSchema,
  type DomainsRecommenderSchemasRequest,
} from "../models/domains-recommender-schemas-request.js";
import {
  getRecommenderSchemaResponseSchema,
  type GetRecommenderSchemaResponse,
} from "../models/get-recommender-schema-response.js";
import {
  listRecommenderSchemasResponseSchema,
  type ListRecommenderSchemasResponse,
} from "../models/list-recommender-schemas-response.js";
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

export class RecommenderSchemas {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Recommender Schema
   *
   * @remarks
   * Creates a recommender schema. A recommender schema defines the set of data columns available
   * for training recommenders and filters under a domain.
   *
   * @returns Success
   *
   * @throws {@link RecommenderSchemas.CreateRecommenderSchemaError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRecommenderSchema(
    request: RecommenderSchemas.CreateRecommenderSchemaRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateRecommenderSchemaResponse, RecommenderSchemas.CreateRecommenderSchemaError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/recommender-schemas/{RecommenderSchemaName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "RecommenderSchemaName", value: request.recommenderSchemaName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsRecommenderSchemasRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createRecommenderSchemaResponseSchema },
        errorFactory: RecommenderSchemas.CreateRecommenderSchemaError,
      },
      options,
    );
  }

  /**
   * Delete Recommender Schema
   *
   * @remarks
   * Deletes a recommender schema from a domain.
   *
   * @returns Success
   *
   * @throws {@link RecommenderSchemas.DeleteRecommenderSchemaError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRecommenderSchema(
    request: RecommenderSchemas.DeleteRecommenderSchemaRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, RecommenderSchemas.DeleteRecommenderSchemaError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/recommender-schemas/{RecommenderSchemaName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "RecommenderSchemaName", value: request.recommenderSchemaName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: RecommenderSchemas.DeleteRecommenderSchemaError,
      },
      options,
    );
  }

  /**
   * Get Recommender Schema
   *
   * @remarks
   * Retrieves information about a specific recommender schema in a domain.
   *
   * @returns Success
   *
   * @throws {@link RecommenderSchemas.GetRecommenderSchemaError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRecommenderSchema(
    request: RecommenderSchemas.GetRecommenderSchemaRequest,
    options?: RequestOptions,
  ): ApiPromise<GetRecommenderSchemaResponse, RecommenderSchemas.GetRecommenderSchemaError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/recommender-schemas/{RecommenderSchemaName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "RecommenderSchemaName", value: request.recommenderSchemaName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getRecommenderSchemaResponseSchema },
        errorFactory: RecommenderSchemas.GetRecommenderSchemaError,
      },
      options,
    );
  }

  /**
   * List Recommender Schemas
   *
   * @remarks
   * Returns a list of recommender schemas in the specified domain.
   *
   * @returns Success
   *
   * @throws {@link RecommenderSchemas.ListRecommenderSchemasError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRecommenderSchemas(
    request: RecommenderSchemas.ListRecommenderSchemasRequest,
    options?: RequestOptions,
  ): ApiPromise<ListRecommenderSchemasResponse, RecommenderSchemas.ListRecommenderSchemasError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/recommender-schemas"),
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
        success: { kind: "json", schema: listRecommenderSchemasResponseSchema },
        errorFactory: RecommenderSchemas.ListRecommenderSchemasError,
      },
      options,
    );
  }
}

export namespace RecommenderSchemas {
  export type CreateRecommenderSchemaRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The name of the recommender schema. The name must be unique within the domain. */
    recommenderSchemaName: string;
    body?: DomainsRecommenderSchemasRequest;
  };

  export class CreateRecommenderSchemaError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRecommenderSchemaError> = [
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

  export type DeleteRecommenderSchemaRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The name of the recommender schema to delete. */
    recommenderSchemaName: string;
  };

  export class DeleteRecommenderSchemaError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRecommenderSchemaError> = [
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

  export type GetRecommenderSchemaRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The name of the recommender schema to retrieve. */
    recommenderSchemaName: string;
  };

  export class GetRecommenderSchemaError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRecommenderSchemaError> = [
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

  export type ListRecommenderSchemasRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /**
     * The maximum number of recommender schemas to return in the response. The default value is
     * 100.
     */
    maxResults?: number;
    /**
     * A token received from a previous ListRecommenderSchemas call to retrieve the next page of
     * results.
     */
    nextToken?: string;
  };

  export class ListRecommenderSchemasError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRecommenderSchemasError> = [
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
