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
  domainsDomainObjectTypesRequestSchema,
  type DomainsDomainObjectTypesRequest,
} from "../models/domains-domain-object-types-request.js";
import {
  getDomainObjectTypeResponseSchema,
  type GetDomainObjectTypeResponse,
} from "../models/get-domain-object-type-response.js";
import {
  listDomainObjectTypesResponseSchema,
  type ListDomainObjectTypesResponse,
} from "../models/list-domain-object-types-response.js";
import {
  profileInternalServerExceptionSchema,
  type ProfileInternalServerException,
} from "../models/profile-internal-server-exception.js";
import {
  profileResourceNotFoundExceptionSchema,
  type ProfileResourceNotFoundException,
} from "../models/profile-resource-not-found-exception.js";
import {
  putDomainObjectTypeResponseSchema,
  type PutDomainObjectTypeResponse,
} from "../models/put-domain-object-type-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class DomainObjectTypes {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Domain Object Type
   *
   * @remarks
   * Delete a DomainObjectType for the given Domain and ObjectType name.
   *
   * @returns Success
   *
   * @throws {@link DomainObjectTypes.DeleteDomainObjectTypeError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDomainObjectType(
    request: DomainObjectTypes.DeleteDomainObjectTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, DomainObjectTypes.DeleteDomainObjectTypeError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/domain-object-types/{ObjectTypeName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "ObjectTypeName", value: request.objectTypeName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: DomainObjectTypes.DeleteDomainObjectTypeError,
      },
      options,
    );
  }

  /**
   * Get Domain Object Type
   *
   * @remarks
   * Return a DomainObjectType for the input Domain and ObjectType names.
   *
   * @returns Success
   *
   * @throws {@link DomainObjectTypes.GetDomainObjectTypeError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDomainObjectType(
    request: DomainObjectTypes.GetDomainObjectTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDomainObjectTypeResponse, DomainObjectTypes.GetDomainObjectTypeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/domain-object-types/{ObjectTypeName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "ObjectTypeName", value: request.objectTypeName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDomainObjectTypeResponseSchema },
        errorFactory: DomainObjectTypes.GetDomainObjectTypeError,
      },
      options,
    );
  }

  /**
   * List Domain Object Types
   *
   * @remarks
   * List all DomainObjectType(s) in a Customer Profiles domain.
   *
   * @returns Success
   *
   * @throws {@link DomainObjectTypes.ListDomainObjectTypesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDomainObjectTypes(
    request: DomainObjectTypes.ListDomainObjectTypesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDomainObjectTypesResponse, DomainObjectTypes.ListDomainObjectTypesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/domain-object-types"),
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
        success: { kind: "json", schema: listDomainObjectTypesResponseSchema },
        errorFactory: DomainObjectTypes.ListDomainObjectTypesError,
      },
      options,
    );
  }

  /**
   * Put Domain Object Type
   *
   * @remarks
   * Create/Update a DomainObjectType in a Customer Profiles domain. To create a new
   * DomainObjectType, Data Store needs to be enabled on the Domain.
   *
   * @returns Success
   *
   * @throws {@link DomainObjectTypes.PutDomainObjectTypeError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putDomainObjectType(
    request: DomainObjectTypes.PutDomainObjectTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<PutDomainObjectTypeResponse, DomainObjectTypes.PutDomainObjectTypeError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/domain-object-types/{ObjectTypeName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "ObjectTypeName", value: request.objectTypeName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsDomainObjectTypesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putDomainObjectTypeResponseSchema },
        errorFactory: DomainObjectTypes.PutDomainObjectTypeError,
      },
      options,
    );
  }
}

export namespace DomainObjectTypes {
  export type DeleteDomainObjectTypeRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The unique name of the domain object type. */
    objectTypeName: string;
  };

  export class DeleteDomainObjectTypeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDomainObjectTypeError> = [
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

  export type GetDomainObjectTypeRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The unique name of the domain object type. */
    objectTypeName: string;
  };

  export class GetDomainObjectTypeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDomainObjectTypeError> = [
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

  export type ListDomainObjectTypesRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The maximum number of domain object types returned per page. */
    maxResults?: number;
    /** The pagination token from the previous call to ListDomainObjectTypes. */
    nextToken?: string;
  };

  export class ListDomainObjectTypesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDomainObjectTypesError> = [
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

  export type PutDomainObjectTypeRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The unique name of the domain object type. */
    objectTypeName: string;
    body?: DomainsDomainObjectTypesRequest;
  };

  export class PutDomainObjectTypeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutDomainObjectTypeError> = [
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
