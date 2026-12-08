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
  casesAccessDeniedExceptionSchema,
  type CasesAccessDeniedException,
} from "../models/cases-access-denied-exception.js";
import {
  casesConflictExceptionSchema,
  type CasesConflictException,
} from "../models/cases-conflict-exception.js";
import {
  casesResourceNotFoundExceptionSchema,
  type CasesResourceNotFoundException,
} from "../models/cases-resource-not-found-exception.js";
import {
  casesServiceQuotaExceededExceptionSchema,
  type CasesServiceQuotaExceededException,
} from "../models/cases-service-quota-exceeded-exception.js";
import {
  casesThrottlingExceptionSchema,
  type CasesThrottlingException,
} from "../models/cases-throttling-exception.js";
import {
  createTemplateResponseSchema,
  type CreateTemplateResponse,
} from "../models/create-template-response.js";
import {
  domainsTemplatesRequestUpdateTemplateSchema,
  type DomainsTemplatesRequestUpdateTemplate,
} from "../models/domains-templates-request-update-template.js";
import {
  domainsTemplatesRequestSchema,
  type DomainsTemplatesRequest,
} from "../models/domains-templates-request.js";
import {
  getProfileObjectTypeTemplateResponseSchema,
  type GetProfileObjectTypeTemplateResponse,
} from "../models/get-profile-object-type-template-response.js";
import { getTemplateResponseSchema, type GetTemplateResponse } from "../models/get-template-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listProfileObjectTypeTemplatesResponseSchema,
  type ListProfileObjectTypeTemplatesResponse,
} from "../models/list-profile-object-type-templates-response.js";
import {
  profileInternalServerExceptionSchema,
  type ProfileInternalServerException,
} from "../models/profile-internal-server-exception.js";
import {
  profileResourceNotFoundExceptionSchema,
  type ProfileResourceNotFoundException,
} from "../models/profile-resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Templates {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Template
   *
   * @remarks
   * Creates a template in the Cases domain. This template is used to define the case object model
   * (that is, to define what data can be captured on cases) in a Cases domain. A template must have
   * a unique name within a domain, and it must reference existing field IDs and layout IDs.
   * Additionally, multiple fields with same IDs are not allowed within the same Template. A
   * template can be either Active or Inactive, as indicated by its status. Inactive templates
   * cannot be used to create cases. Other template APIs are: DeleteTemplate GetTemplate
   * ListTemplates UpdateTemplate
   *
   * @returns Success
   *
   * @throws {@link Templates.CreateTemplateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTemplate(
    request: Templates.CreateTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateTemplateResponse, Templates.CreateTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi("/domains/{domainId}/templates"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainId", value: request.domainId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsTemplatesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createTemplateResponseSchema },
        errorFactory: Templates.CreateTemplateError,
      },
      options,
    );
  }

  /**
   * Delete Template
   *
   * @remarks
   * Deletes a Cases template. You can delete up to 100 templates per domain. After a Cases template
   * is deleted: You can still retrieve the template by calling GetTemplate. You cannot update the
   * template. You cannot create a case by using the deleted template. Deleted templates are not
   * included in the ListTemplates response.
   *
   * @returns Success
   *
   * @throws {@link Templates.DeleteTemplateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTemplate(
    request: Templates.DeleteTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Templates.DeleteTemplateError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi(
          "/domains/{domainId}/templates/{templateId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainId", value: request.domainId, schema: s.string() },
          { name: "templateId", value: request.templateId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Templates.DeleteTemplateError,
      },
      options,
    );
  }

  /**
   * Get Profile Object Type Template
   *
   * @remarks
   * Returns the template information for a specific object type. A template is a predefined
   * ProfileObjectType, such as “Salesforce-Account” or “Salesforce-Contact.” When a user sends a
   * ProfileObject, using the PutProfileObject API, with an ObjectTypeName that matches one of the
   * TemplateIds, it uses the mappings from the template.
   *
   * @returns Success
   *
   * @throws {@link Templates.GetProfileObjectTypeTemplateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getProfileObjectTypeTemplate(
    request: Templates.GetProfileObjectTypeTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<GetProfileObjectTypeTemplateResponse, Templates.GetProfileObjectTypeTemplateError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/templates/{TemplateId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "TemplateId", value: request.templateId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getProfileObjectTypeTemplateResponseSchema },
        errorFactory: Templates.GetProfileObjectTypeTemplateError,
      },
      options,
    );
  }

  /**
   * Get Template
   *
   * @remarks
   * Returns the details for the requested template. Other template APIs are: CreateTemplate
   * DeleteTemplate ListTemplates UpdateTemplate
   *
   * @returns Success
   *
   * @throws {@link Templates.GetTemplateError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTemplate(
    request: Templates.GetTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<GetTemplateResponse, Templates.GetTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi(
          "/domains/{domainId}/templates/{templateId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainId", value: request.domainId, schema: s.string() },
          { name: "templateId", value: request.templateId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getTemplateResponseSchema },
        errorFactory: Templates.GetTemplateError,
      },
      options,
    );
  }

  /**
   * List Profile Object Type Templates
   *
   * @remarks
   * Lists all of the template information for object types.
   *
   * @returns Success
   *
   * @throws {@link Templates.ListProfileObjectTypeTemplatesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listProfileObjectTypeTemplates(
    request: Templates.ListProfileObjectTypeTemplatesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListProfileObjectTypeTemplatesResponse, Templates.ListProfileObjectTypeTemplatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/templates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "next-token", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "max-results", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listProfileObjectTypeTemplatesResponseSchema },
        errorFactory: Templates.ListProfileObjectTypeTemplatesError,
      },
      options,
    );
  }

  /**
   * Update Template
   *
   * @remarks
   * Updates the attributes of an existing template. The template attributes that can be modified
   * include name, description, layoutConfiguration, requiredFields, and status. At least one of
   * these attributes must not be null. If a null value is provided for a given attribute, that
   * attribute is ignored and its current value is preserved. Other template APIs are:
   * CreateTemplate DeleteTemplate GetTemplate ListTemplates
   *
   * @returns Success
   *
   * @throws {@link Templates.UpdateTemplateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateTemplate(
    request: Templates.UpdateTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Templates.UpdateTemplateError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi(
          "/domains/{domainId}/templates/{templateId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainId", value: request.domainId, schema: s.string() },
          { name: "templateId", value: request.templateId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsTemplatesRequestUpdateTemplateSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Templates.UpdateTemplateError,
      },
      options,
    );
  }
}

export namespace Templates {
  export type CreateTemplateRequest = {
    /** The unique identifier of the Cases domain. */
    domainId: string;
    body?: DomainsTemplatesRequest;
  };

  export class CreateTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"casesConflictException", CasesConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesServiceQuotaExceededException", CasesServiceQuotaExceededException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTemplateError> = [
      {
        on: 403,
        kind: "casesAccessDeniedException",
        decode: { kind: "json", schema: casesAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "casesConflictException",
        decode: { kind: "json", schema: casesConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "casesResourceNotFoundException",
        decode: { kind: "json", schema: casesResourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "casesServiceQuotaExceededException",
        decode: { kind: "json", schema: casesServiceQuotaExceededExceptionSchema },
      },
      {
        on: 429,
        kind: "casesThrottlingException",
        decode: { kind: "json", schema: casesThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteTemplateRequest = {
    /** The unique identifier of the Cases domain. */
    domainId: string;
    /** A unique identifier of a template. */
    templateId: string;
  };

  export class DeleteTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"casesConflictException", CasesConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTemplateError> = [
      {
        on: 403,
        kind: "casesAccessDeniedException",
        decode: { kind: "json", schema: casesAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "casesConflictException",
        decode: { kind: "json", schema: casesConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "casesResourceNotFoundException",
        decode: { kind: "json", schema: casesResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "casesThrottlingException",
        decode: { kind: "json", schema: casesThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetProfileObjectTypeTemplateRequest = {
    /** A unique identifier for the object template. */
    templateId: string;
  };

  export class GetProfileObjectTypeTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetProfileObjectTypeTemplateError> = [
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

  export type GetTemplateRequest = {
    /** The unique identifier of the Cases domain. */
    domainId: string;
    /** A unique identifier of a template. */
    templateId: string;
  };

  export class GetTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTemplateError> = [
      {
        on: 403,
        kind: "casesAccessDeniedException",
        decode: { kind: "json", schema: casesAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "casesResourceNotFoundException",
        decode: { kind: "json", schema: casesResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "casesThrottlingException",
        decode: { kind: "json", schema: casesThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListProfileObjectTypeTemplatesRequest = {
    /** The pagination token from the previous ListObjectTypeTemplates API call. */
    nextToken?: string;
    /** The maximum number of objects returned per page. */
    maxResults?: number;
  };

  export class ListProfileObjectTypeTemplatesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListProfileObjectTypeTemplatesError> = [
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

  export type UpdateTemplateRequest = {
    /** The unique identifier of the Cases domain. */
    domainId: string;
    /** A unique identifier for the template. */
    templateId: string;
    body?: DomainsTemplatesRequestUpdateTemplate;
  };

  export class UpdateTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"casesConflictException", CasesConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesServiceQuotaExceededException", CasesServiceQuotaExceededException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateTemplateError> = [
      {
        on: 403,
        kind: "casesAccessDeniedException",
        decode: { kind: "json", schema: casesAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "casesConflictException",
        decode: { kind: "json", schema: casesConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "casesResourceNotFoundException",
        decode: { kind: "json", schema: casesResourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "casesServiceQuotaExceededException",
        decode: { kind: "json", schema: casesServiceQuotaExceededExceptionSchema },
      },
      {
        on: 429,
        kind: "casesThrottlingException",
        decode: { kind: "json", schema: casesThrottlingExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
