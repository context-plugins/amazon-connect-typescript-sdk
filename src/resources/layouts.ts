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
  createDomainLayoutResponseSchema,
  type CreateDomainLayoutResponse,
} from "../models/create-domain-layout-response.js";
import { createLayoutResponseSchema, type CreateLayoutResponse } from "../models/create-layout-response.js";
import {
  deleteDomainLayoutResponseSchema,
  type DeleteDomainLayoutResponse,
} from "../models/delete-domain-layout-response.js";
import {
  domainsLayoutsRequestCreateDomainLayoutSchema,
  type DomainsLayoutsRequestCreateDomainLayout,
} from "../models/domains-layouts-request-create-domain-layout.js";
import {
  domainsLayoutsRequestUpdateDomainLayoutSchema,
  type DomainsLayoutsRequestUpdateDomainLayout,
} from "../models/domains-layouts-request-update-domain-layout.js";
import {
  domainsLayoutsRequestUpdateLayoutSchema,
  type DomainsLayoutsRequestUpdateLayout,
} from "../models/domains-layouts-request-update-layout.js";
import {
  domainsLayoutsRequestSchema,
  type DomainsLayoutsRequest,
} from "../models/domains-layouts-request.js";
import {
  getDomainLayoutResponseSchema,
  type GetDomainLayoutResponse,
} from "../models/get-domain-layout-response.js";
import { getLayoutResponseSchema, type GetLayoutResponse } from "../models/get-layout-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listDomainLayoutsResponseSchema,
  type ListDomainLayoutsResponse,
} from "../models/list-domain-layouts-response.js";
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
  updateDomainLayoutResponseSchema,
  type UpdateDomainLayoutResponse,
} from "../models/update-domain-layout-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Layouts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Domain Layout
   *
   * @remarks
   * Creates the layout to view data for a specific domain. This API can only be invoked from the
   * Amazon Connect admin website.
   *
   * @returns Success
   *
   * @throws {@link Layouts.CreateDomainLayoutError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDomainLayout(
    request: Layouts.CreateDomainLayoutRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateDomainLayoutResponse, Layouts.CreateDomainLayoutError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/layouts/{LayoutDefinitionName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "LayoutDefinitionName", value: request.layoutDefinitionName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsLayoutsRequestCreateDomainLayoutSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDomainLayoutResponseSchema },
        errorFactory: Layouts.CreateDomainLayoutError,
      },
      options,
    );
  }

  /**
   * Create Layout
   *
   * @remarks
   * Creates a layout in the Cases domain. Layouts define the following configuration in the top
   * section and More Info tab of the Cases user interface: Fields to display to the users Field
   * ordering Title and Status fields cannot be part of layouts since they are not configurable.
   *
   * @returns Success
   *
   * @throws {@link Layouts.CreateLayoutError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createLayout(
    request: Layouts.CreateLayoutRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateLayoutResponse, Layouts.CreateLayoutError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi("/domains/{domainId}/layouts"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainId", value: request.domainId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsLayoutsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createLayoutResponseSchema },
        errorFactory: Layouts.CreateLayoutError,
      },
      options,
    );
  }

  /**
   * Delete Domain Layout
   *
   * @remarks
   * Deletes the layout used to view data for a specific domain. This API can only be invoked from
   * the Amazon Connect admin website.
   *
   * @returns Success
   *
   * @throws {@link Layouts.DeleteDomainLayoutError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDomainLayout(
    request: Layouts.DeleteDomainLayoutRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteDomainLayoutResponse, Layouts.DeleteDomainLayoutError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/layouts/{LayoutDefinitionName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "LayoutDefinitionName", value: request.layoutDefinitionName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: deleteDomainLayoutResponseSchema },
        errorFactory: Layouts.DeleteDomainLayoutError,
      },
      options,
    );
  }

  /**
   * Delete Layout
   *
   * @remarks
   * Deletes a layout from a Cases template. You can delete up to 100 layouts per domain. After a
   * layout is deleted: You can still retrieve the layout by calling GetLayout. You cannot update a
   * deleted layout by calling UpdateLayout; it throws a ValidationException. Deleted layouts are
   * not included in the ListLayouts response.
   *
   * @returns Success
   *
   * @throws {@link Layouts.DeleteLayoutError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteLayout(
    request: Layouts.DeleteLayoutRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Layouts.DeleteLayoutError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi(
          "/domains/{domainId}/layouts/{layoutId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainId", value: request.domainId, schema: s.string() },
          { name: "layoutId", value: request.layoutId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Layouts.DeleteLayoutError,
      },
      options,
    );
  }

  /**
   * Get Domain Layout
   *
   * @remarks
   * Gets the layout to view data for a specific domain. This API can only be invoked from the
   * Amazon Connect admin website.
   *
   * @returns Success
   *
   * @throws {@link Layouts.GetDomainLayoutError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDomainLayout(
    request: Layouts.GetDomainLayoutRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDomainLayoutResponse, Layouts.GetDomainLayoutError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/layouts/{LayoutDefinitionName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "LayoutDefinitionName", value: request.layoutDefinitionName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDomainLayoutResponseSchema },
        errorFactory: Layouts.GetDomainLayoutError,
      },
      options,
    );
  }

  /**
   * Get Layout
   *
   * @remarks
   * Returns the details for the requested layout.
   *
   * @returns Success
   *
   * @throws {@link Layouts.GetLayoutError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLayout(
    request: Layouts.GetLayoutRequest,
    options?: RequestOptions,
  ): ApiPromise<GetLayoutResponse, Layouts.GetLayoutError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi(
          "/domains/{domainId}/layouts/{layoutId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainId", value: request.domainId, schema: s.string() },
          { name: "layoutId", value: request.layoutId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getLayoutResponseSchema },
        errorFactory: Layouts.GetLayoutError,
      },
      options,
    );
  }

  /**
   * List Domain Layouts
   *
   * @remarks
   * Lists the existing layouts that can be used to view data for a specific domain. This API can
   * only be invoked from the Amazon Connect admin website.
   *
   * @returns Success
   *
   * @throws {@link Layouts.ListDomainLayoutsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDomainLayouts(
    request: Layouts.ListDomainLayoutsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListDomainLayoutsResponse, Layouts.ListDomainLayoutsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/layouts"),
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
        success: { kind: "json", schema: listDomainLayoutsResponseSchema },
        errorFactory: Layouts.ListDomainLayoutsError,
      },
      options,
    );
  }

  /**
   * Update Domain Layout
   *
   * @remarks
   * Updates the layout used to view data for a specific domain. This API can only be invoked from
   * the Amazon Connect admin website.
   *
   * @returns Success
   *
   * @throws {@link Layouts.UpdateDomainLayoutError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDomainLayout(
    request: Layouts.UpdateDomainLayoutRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateDomainLayoutResponse, Layouts.UpdateDomainLayoutError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/layouts/{LayoutDefinitionName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "LayoutDefinitionName", value: request.layoutDefinitionName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsLayoutsRequestUpdateDomainLayoutSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateDomainLayoutResponseSchema },
        errorFactory: Layouts.UpdateDomainLayoutError,
      },
      options,
    );
  }

  /**
   * Update Layout
   *
   * @remarks
   * Updates the attributes of an existing layout. If the action is successful, the service sends
   * back an HTTP 200 response with an empty HTTP body. A ValidationException is returned when you
   * add non-existent fieldIds to a layout. Title and Status fields cannot be part of layouts
   * because they are not configurable.
   *
   * @returns Success
   *
   * @throws {@link Layouts.UpdateLayoutError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateLayout(
    request: Layouts.UpdateLayoutRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Layouts.UpdateLayoutError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi(
          "/domains/{domainId}/layouts/{layoutId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainId", value: request.domainId, schema: s.string() },
          { name: "layoutId", value: request.layoutId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsLayoutsRequestUpdateLayoutSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Layouts.UpdateLayoutError,
      },
      options,
    );
  }
}

export namespace Layouts {
  export type CreateDomainLayoutRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The unique name of the layout. */
    layoutDefinitionName: string;
    body?: DomainsLayoutsRequestCreateDomainLayout;
  };

  export class CreateDomainLayoutError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDomainLayoutError> = [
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

  export type CreateLayoutRequest = {
    /** The unique identifier of the Cases domain. */
    domainId: string;
    body?: DomainsLayoutsRequest;
  };

  export class CreateLayoutError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"casesConflictException", CasesConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesServiceQuotaExceededException", CasesServiceQuotaExceededException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateLayoutError> = [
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

  export type DeleteDomainLayoutRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The unique name of the layout. */
    layoutDefinitionName: string;
  };

  export class DeleteDomainLayoutError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDomainLayoutError> = [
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

  export type DeleteLayoutRequest = {
    /** The unique identifier of the Cases domain. */
    domainId: string;
    /** The unique identifier of the layout. */
    layoutId: string;
  };

  export class DeleteLayoutError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"casesConflictException", CasesConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLayoutError> = [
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

  export type GetDomainLayoutRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The unique name of the layout. */
    layoutDefinitionName: string;
  };

  export class GetDomainLayoutError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDomainLayoutError> = [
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

  export type GetLayoutRequest = {
    /** The unique identifier of the Cases domain. */
    domainId: string;
    /** The unique identifier of the layout. */
    layoutId: string;
  };

  export class GetLayoutError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLayoutError> = [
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

  export type ListDomainLayoutsRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** Identifies the next page of results to return. */
    nextToken?: string;
    /** The maximum number of objects returned per page. */
    maxResults?: number;
  };

  export class ListDomainLayoutsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDomainLayoutsError> = [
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

  export type UpdateDomainLayoutRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The unique name of the layout. */
    layoutDefinitionName: string;
    body?: DomainsLayoutsRequestUpdateDomainLayout;
  };

  export class UpdateDomainLayoutError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDomainLayoutError> = [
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

  export type UpdateLayoutRequest = {
    /** The unique identifier of the Cases domain. */
    domainId: string;
    /** The unique identifier of the layout. */
    layoutId: string;
    body?: DomainsLayoutsRequestUpdateLayout;
  };

  export class UpdateLayoutError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"casesConflictException", CasesConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesServiceQuotaExceededException", CasesServiceQuotaExceededException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateLayoutError> = [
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
