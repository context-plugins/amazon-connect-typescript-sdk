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
  deleteProfileObjectTypeResponseSchema,
  type DeleteProfileObjectTypeResponse,
} from "../models/delete-profile-object-type-response.js";
import {
  domainsObjectTypesRequestSchema,
  type DomainsObjectTypesRequest,
} from "../models/domains-object-types-request.js";
import {
  getProfileObjectTypeResponseSchema,
  type GetProfileObjectTypeResponse,
} from "../models/get-profile-object-type-response.js";
import {
  listProfileObjectTypesResponseSchema,
  type ListProfileObjectTypesResponse,
} from "../models/list-profile-object-types-response.js";
import {
  profileInternalServerExceptionSchema,
  type ProfileInternalServerException,
} from "../models/profile-internal-server-exception.js";
import {
  profileResourceNotFoundExceptionSchema,
  type ProfileResourceNotFoundException,
} from "../models/profile-resource-not-found-exception.js";
import {
  putProfileObjectTypeResponseSchema,
  type PutProfileObjectTypeResponse,
} from "../models/put-profile-object-type-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class ObjectTypes {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Profile Object Type
   *
   * @remarks
   * Removes a ProfileObjectType from a specific domain as well as removes all the ProfileObjects of
   * that type. It also disables integrations from this specific ProfileObjectType. In addition, it
   * scrubs all of the fields of the standard profile that were populated from this
   * ProfileObjectType.
   *
   * @returns Success
   *
   * @throws {@link ObjectTypes.DeleteProfileObjectTypeError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteProfileObjectType(
    request: ObjectTypes.DeleteProfileObjectTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteProfileObjectTypeResponse, ObjectTypes.DeleteProfileObjectTypeError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/object-types/{ObjectTypeName}"),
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
        success: { kind: "json", schema: deleteProfileObjectTypeResponseSchema },
        errorFactory: ObjectTypes.DeleteProfileObjectTypeError,
      },
      options,
    );
  }

  /**
   * Get Profile Object Type
   *
   * @remarks
   * Returns the object types for a specific domain.
   *
   * @returns Success
   *
   * @throws {@link ObjectTypes.GetProfileObjectTypeError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getProfileObjectType(
    request: ObjectTypes.GetProfileObjectTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<GetProfileObjectTypeResponse, ObjectTypes.GetProfileObjectTypeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/object-types/{ObjectTypeName}"),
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
        success: { kind: "json", schema: getProfileObjectTypeResponseSchema },
        errorFactory: ObjectTypes.GetProfileObjectTypeError,
      },
      options,
    );
  }

  /**
   * List Profile Object Types
   *
   * @remarks
   * Lists all of the templates available within the service.
   *
   * @returns Success
   *
   * @throws {@link ObjectTypes.ListProfileObjectTypesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listProfileObjectTypes(
    request: ObjectTypes.ListProfileObjectTypesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListProfileObjectTypesResponse, ObjectTypes.ListProfileObjectTypesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/object-types"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [
          { name: "next-token", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "max-results", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listProfileObjectTypesResponseSchema },
        errorFactory: ObjectTypes.ListProfileObjectTypesError,
      },
      options,
    );
  }

  /**
   * Put Profile Object Type
   *
   * @remarks
   * Defines a ProfileObjectType. To add or remove tags on an existing ObjectType, see
   * TagResource/UntagResource.
   *
   * @returns Success
   *
   * @throws {@link ObjectTypes.PutProfileObjectTypeError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putProfileObjectType(
    request: ObjectTypes.PutProfileObjectTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<PutProfileObjectTypeResponse, ObjectTypes.PutProfileObjectTypeError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/object-types/{ObjectTypeName}"),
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
          schema: s.optional(s.lazy(() => domainsObjectTypesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putProfileObjectTypeResponseSchema },
        errorFactory: ObjectTypes.PutProfileObjectTypeError,
      },
      options,
    );
  }
}

export namespace ObjectTypes {
  export type DeleteProfileObjectTypeRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The name of the profile object type. */
    objectTypeName: string;
  };

  export class DeleteProfileObjectTypeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteProfileObjectTypeError> = [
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

  export type GetProfileObjectTypeRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The name of the profile object type. */
    objectTypeName: string;
  };

  export class GetProfileObjectTypeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetProfileObjectTypeError> = [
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

  export type ListProfileObjectTypesRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** Identifies the next page of results to return. */
    nextToken?: string;
    /** The maximum number of objects returned per page. */
    maxResults?: number;
  };

  export class ListProfileObjectTypesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProfileObjectTypesError> = [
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

  export type PutProfileObjectTypeRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The name of the profile object type. */
    objectTypeName: string;
    body?: DomainsObjectTypesRequest;
  };

  export class PutProfileObjectTypeError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutProfileObjectTypeError> = [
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
