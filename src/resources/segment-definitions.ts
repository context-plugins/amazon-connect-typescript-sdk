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
  createSegmentDefinitionResponseSchema,
  type CreateSegmentDefinitionResponse,
} from "../models/create-segment-definition-response.js";
import {
  deleteSegmentDefinitionResponseSchema,
  type DeleteSegmentDefinitionResponse,
} from "../models/delete-segment-definition-response.js";
import {
  domainsSegmentDefinitionsRequestSchema,
  type DomainsSegmentDefinitionsRequest,
} from "../models/domains-segment-definitions-request.js";
import {
  getSegmentDefinitionResponseSchema,
  type GetSegmentDefinitionResponse,
} from "../models/get-segment-definition-response.js";
import {
  listSegmentDefinitionsResponseSchema,
  type ListSegmentDefinitionsResponse,
} from "../models/list-segment-definitions-response.js";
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

export class SegmentDefinitions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Segment Definition
   *
   * @remarks
   * Creates a segment definition associated to the given domain.
   *
   * @returns Success
   *
   * @throws {@link SegmentDefinitions.CreateSegmentDefinitionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSegmentDefinition(
    request: SegmentDefinitions.CreateSegmentDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateSegmentDefinitionResponse, SegmentDefinitions.CreateSegmentDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/segment-definitions/{SegmentDefinitionName}",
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
          schema: s.optional(s.lazy(() => domainsSegmentDefinitionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createSegmentDefinitionResponseSchema },
        errorFactory: SegmentDefinitions.CreateSegmentDefinitionError,
      },
      options,
    );
  }

  /**
   * Delete Segment Definition
   *
   * @remarks
   * Deletes a segment definition from the domain.
   *
   * @returns Success
   *
   * @throws {@link SegmentDefinitions.DeleteSegmentDefinitionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSegmentDefinition(
    request: SegmentDefinitions.DeleteSegmentDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteSegmentDefinitionResponse, SegmentDefinitions.DeleteSegmentDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/segment-definitions/{SegmentDefinitionName}",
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
        success: { kind: "json", schema: deleteSegmentDefinitionResponseSchema },
        errorFactory: SegmentDefinitions.DeleteSegmentDefinitionError,
      },
      options,
    );
  }

  /**
   * Get Segment Definition
   *
   * @remarks
   * Gets a segment definition from the domain.
   *
   * @returns Success
   *
   * @throws {@link SegmentDefinitions.GetSegmentDefinitionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSegmentDefinition(
    request: SegmentDefinitions.GetSegmentDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSegmentDefinitionResponse, SegmentDefinitions.GetSegmentDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/segment-definitions/{SegmentDefinitionName}",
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
        success: { kind: "json", schema: getSegmentDefinitionResponseSchema },
        errorFactory: SegmentDefinitions.GetSegmentDefinitionError,
      },
      options,
    );
  }

  /**
   * List Segment Definitions
   *
   * @remarks
   * Lists all segment definitions under a domain.
   *
   * @returns Success
   *
   * @throws {@link SegmentDefinitions.ListSegmentDefinitionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSegmentDefinitions(
    request: SegmentDefinitions.ListSegmentDefinitionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListSegmentDefinitionsResponse, SegmentDefinitions.ListSegmentDefinitionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/segment-definitions"),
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
        success: { kind: "json", schema: listSegmentDefinitionsResponseSchema },
        errorFactory: SegmentDefinitions.ListSegmentDefinitionsError,
      },
      options,
    );
  }
}

export namespace SegmentDefinitions {
  export type CreateSegmentDefinitionRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The unique name of the segment definition. */
    segmentDefinitionName: string;
    body?: DomainsSegmentDefinitionsRequest;
  };

  export class CreateSegmentDefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSegmentDefinitionError> = [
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

  export type DeleteSegmentDefinitionRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The unique name of the segment definition. */
    segmentDefinitionName: string;
  };

  export class DeleteSegmentDefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSegmentDefinitionError> = [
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

  export type GetSegmentDefinitionRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The unique name of the segment definition. */
    segmentDefinitionName: string;
  };

  export class GetSegmentDefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSegmentDefinitionError> = [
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

  export type ListSegmentDefinitionsRequest = {
    /** The unique identifier of the domain. */
    domainName: string;
    /** The maximum number of objects returned per page. */
    maxResults?: number;
    /** The pagination token from the previous call. */
    nextToken?: string;
  };

  export class ListSegmentDefinitionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSegmentDefinitionsError> = [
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
