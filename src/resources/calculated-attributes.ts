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
  createCalculatedAttributeDefinitionResponseSchema,
  type CreateCalculatedAttributeDefinitionResponse,
} from "../models/create-calculated-attribute-definition-response.js";
import {
  domainsCalculatedAttributesRequestUpdateCalculatedAttributeDefinitionSchema,
  type DomainsCalculatedAttributesRequestUpdateCalculatedAttributeDefinition,
} from "../models/domains-calculated-attributes-request-update-calculated-attribute-definition.js";
import {
  domainsCalculatedAttributesRequestSchema,
  type DomainsCalculatedAttributesRequest,
} from "../models/domains-calculated-attributes-request.js";
import {
  getCalculatedAttributeDefinitionResponseSchema,
  type GetCalculatedAttributeDefinitionResponse,
} from "../models/get-calculated-attribute-definition-response.js";
import {
  getCalculatedAttributeForProfileResponseSchema,
  type GetCalculatedAttributeForProfileResponse,
} from "../models/get-calculated-attribute-for-profile-response.js";
import {
  listCalculatedAttributeDefinitionsResponseSchema,
  type ListCalculatedAttributeDefinitionsResponse,
} from "../models/list-calculated-attribute-definitions-response.js";
import {
  listCalculatedAttributesForProfileResponseSchema,
  type ListCalculatedAttributesForProfileResponse,
} from "../models/list-calculated-attributes-for-profile-response.js";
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
  updateCalculatedAttributeDefinitionResponseSchema,
  type UpdateCalculatedAttributeDefinitionResponse,
} from "../models/update-calculated-attribute-definition-response.js";
import type { Servers } from "../servers.js";

export class CalculatedAttributes {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Calculated Attribute Definition
   *
   * @remarks
   * Creates a new calculated attribute definition. After creation, new object data ingested into
   * Customer Profiles will be included in the calculated attribute, which can be retrieved for a
   * profile using the GetCalculatedAttributeForProfile API. Defining a calculated attribute makes
   * it available for all profiles within a domain. Each calculated attribute can only reference one
   * ObjectType and at most, two fields from that ObjectType.
   *
   * @returns Success
   *
   * @throws {@link CalculatedAttributes.CreateCalculatedAttributeDefinitionError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCalculatedAttributeDefinition(
    request: CalculatedAttributes.CreateCalculatedAttributeDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<
    CreateCalculatedAttributeDefinitionResponse,
    CalculatedAttributes.CreateCalculatedAttributeDefinitionError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/calculated-attributes/{CalculatedAttributeName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "CalculatedAttributeName", value: request.calculatedAttributeName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsCalculatedAttributesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createCalculatedAttributeDefinitionResponseSchema },
        errorFactory: CalculatedAttributes.CreateCalculatedAttributeDefinitionError,
      },
      options,
    );
  }

  /**
   * Delete Calculated Attribute Definition
   *
   * @remarks
   * Deletes an existing calculated attribute definition. Note that deleting a default calculated
   * attribute is possible, however once deleted, you will be unable to undo that action and will
   * need to recreate it on your own using the CreateCalculatedAttributeDefinition API if you want
   * it back.
   *
   * @returns Success
   *
   * @throws {@link CalculatedAttributes.DeleteCalculatedAttributeDefinitionError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCalculatedAttributeDefinition(
    request: CalculatedAttributes.DeleteCalculatedAttributeDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CalculatedAttributes.DeleteCalculatedAttributeDefinitionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/calculated-attributes/{CalculatedAttributeName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "CalculatedAttributeName", value: request.calculatedAttributeName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CalculatedAttributes.DeleteCalculatedAttributeDefinitionError,
      },
      options,
    );
  }

  /**
   * Get Calculated Attribute Definition
   *
   * @remarks
   * Provides more information on a calculated attribute definition for Customer Profiles.
   *
   * @returns Success
   *
   * @throws {@link CalculatedAttributes.GetCalculatedAttributeDefinitionError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCalculatedAttributeDefinition(
    request: CalculatedAttributes.GetCalculatedAttributeDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetCalculatedAttributeDefinitionResponse,
    CalculatedAttributes.GetCalculatedAttributeDefinitionError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/calculated-attributes/{CalculatedAttributeName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "CalculatedAttributeName", value: request.calculatedAttributeName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCalculatedAttributeDefinitionResponseSchema },
        errorFactory: CalculatedAttributes.GetCalculatedAttributeDefinitionError,
      },
      options,
    );
  }

  /**
   * Get Calculated Attribute For Profile
   *
   * @remarks
   * Retrieve a calculated attribute for a customer profile.
   *
   * @returns Success
   *
   * @throws {@link CalculatedAttributes.GetCalculatedAttributeForProfileError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCalculatedAttributeForProfile(
    request: CalculatedAttributes.GetCalculatedAttributeForProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetCalculatedAttributeForProfileResponse,
    CalculatedAttributes.GetCalculatedAttributeForProfileError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/profile/{ProfileId}/calculated-attributes/{CalculatedAttributeName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "ProfileId", value: request.profileId, schema: s.string() },
          { name: "CalculatedAttributeName", value: request.calculatedAttributeName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCalculatedAttributeForProfileResponseSchema },
        errorFactory: CalculatedAttributes.GetCalculatedAttributeForProfileError,
      },
      options,
    );
  }

  /**
   * List Calculated Attribute Definitions
   *
   * @remarks
   * Lists calculated attribute definitions for Customer Profiles
   *
   * @returns Success
   *
   * @throws {@link CalculatedAttributes.ListCalculatedAttributeDefinitionsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCalculatedAttributeDefinitions(
    request: CalculatedAttributes.ListCalculatedAttributeDefinitionsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListCalculatedAttributeDefinitionsResponse,
    CalculatedAttributes.ListCalculatedAttributeDefinitionsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/calculated-attributes"),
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
        success: { kind: "json", schema: listCalculatedAttributeDefinitionsResponseSchema },
        errorFactory: CalculatedAttributes.ListCalculatedAttributeDefinitionsError,
      },
      options,
    );
  }

  /**
   * List Calculated Attributes For Profile
   *
   * @remarks
   * Retrieve a list of calculated attributes for a customer profile.
   *
   * @returns Success
   *
   * @throws {@link CalculatedAttributes.ListCalculatedAttributesForProfileError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCalculatedAttributesForProfile(
    request: CalculatedAttributes.ListCalculatedAttributesForProfileRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListCalculatedAttributesForProfileResponse,
    CalculatedAttributes.ListCalculatedAttributesForProfileError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/profile/{ProfileId}/calculated-attributes",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "ProfileId", value: request.profileId, schema: s.string() },
        ],
        query: [
          { name: "next-token", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "max-results", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCalculatedAttributesForProfileResponseSchema },
        errorFactory: CalculatedAttributes.ListCalculatedAttributesForProfileError,
      },
      options,
    );
  }

  /**
   * Update Calculated Attribute Definition
   *
   * @remarks
   * Updates an existing calculated attribute definition. When updating the Conditions, note that
   * increasing the date range of a calculated attribute will not trigger inclusion of historical
   * data greater than the current date range.
   *
   * @returns Success
   *
   * @throws {@link CalculatedAttributes.UpdateCalculatedAttributeDefinitionError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCalculatedAttributeDefinition(
    request: CalculatedAttributes.UpdateCalculatedAttributeDefinitionRequest,
    options?: RequestOptions,
  ): ApiPromise<
    UpdateCalculatedAttributeDefinitionResponse,
    CalculatedAttributes.UpdateCalculatedAttributeDefinitionError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/calculated-attributes/{CalculatedAttributeName}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "CalculatedAttributeName", value: request.calculatedAttributeName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => domainsCalculatedAttributesRequestUpdateCalculatedAttributeDefinitionSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: updateCalculatedAttributeDefinitionResponseSchema },
        errorFactory: CalculatedAttributes.UpdateCalculatedAttributeDefinitionError,
      },
      options,
    );
  }
}

export namespace CalculatedAttributes {
  export type CreateCalculatedAttributeDefinitionRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The unique name of the calculated attribute. */
    calculatedAttributeName: string;
    body?: DomainsCalculatedAttributesRequest;
  };

  export class CreateCalculatedAttributeDefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCalculatedAttributeDefinitionError> = [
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

  export type DeleteCalculatedAttributeDefinitionRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The unique name of the calculated attribute. */
    calculatedAttributeName: string;
  };

  export class DeleteCalculatedAttributeDefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCalculatedAttributeDefinitionError> = [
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

  export type GetCalculatedAttributeDefinitionRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The unique name of the calculated attribute. */
    calculatedAttributeName: string;
  };

  export class GetCalculatedAttributeDefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCalculatedAttributeDefinitionError> = [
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

  export type GetCalculatedAttributeForProfileRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The unique identifier of a customer profile. */
    profileId: string;
    /** The unique name of the calculated attribute. */
    calculatedAttributeName: string;
  };

  export class GetCalculatedAttributeForProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCalculatedAttributeForProfileError> = [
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

  export type ListCalculatedAttributeDefinitionsRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The pagination token from the previous call to ListCalculatedAttributeDefinitions. */
    nextToken?: string;
    /** The maximum number of calculated attribute definitions returned per page. */
    maxResults?: number;
  };

  export class ListCalculatedAttributeDefinitionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCalculatedAttributeDefinitionsError> = [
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

  export type ListCalculatedAttributesForProfileRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The unique identifier of a customer profile. */
    profileId: string;
    /** The pagination token from the previous call to ListCalculatedAttributesForProfile. */
    nextToken?: string;
    /** The maximum number of calculated attributes returned per page. */
    maxResults?: number;
  };

  export class ListCalculatedAttributesForProfileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCalculatedAttributesForProfileError> = [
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

  export type UpdateCalculatedAttributeDefinitionRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The unique name of the calculated attribute. */
    calculatedAttributeName: string;
    body?: DomainsCalculatedAttributesRequestUpdateCalculatedAttributeDefinition;
  };

  export class UpdateCalculatedAttributeDefinitionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCalculatedAttributeDefinitionError> = [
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
