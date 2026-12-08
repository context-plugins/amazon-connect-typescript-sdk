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
import { createDomainResponseSchema, type CreateDomainResponse } from "../models/create-domain-response.js";
import {
  domainsRequestCreateDomainSchema,
  type DomainsRequestCreateDomain,
} from "../models/domains-request-create-domain.js";
import {
  domainsRequestUpdateDomainSchema,
  type DomainsRequestUpdateDomain,
} from "../models/domains-request-update-domain.js";
import { domainsRequestSchema, type DomainsRequest } from "../models/domains-request.js";
import { getDomainResponseSchema, type GetDomainResponse } from "../models/get-domain-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  profileCreateDomainResponseSchema,
  type ProfileCreateDomainResponse,
} from "../models/profile-create-domain-response.js";
import {
  profileDeleteDomainResponseSchema,
  type ProfileDeleteDomainResponse,
} from "../models/profile-delete-domain-response.js";
import {
  profileGetDomainResponseSchema,
  type ProfileGetDomainResponse,
} from "../models/profile-get-domain-response.js";
import {
  profileInternalServerExceptionSchema,
  type ProfileInternalServerException,
} from "../models/profile-internal-server-exception.js";
import {
  profileListDomainsResponseSchema,
  type ProfileListDomainsResponse,
} from "../models/profile-list-domains-response.js";
import {
  profileResourceNotFoundExceptionSchema,
  type ProfileResourceNotFoundException,
} from "../models/profile-resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { updateDomainResponseSchema, type UpdateDomainResponse } from "../models/update-domain-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import {
  xAmzTargetDeleteDomainSchema,
  type XAmzTargetDeleteDomain,
} from "../models/xamz-target-delete-domain.js";
import {
  xAmzTargetDescribeDomainSchema,
  type XAmzTargetDescribeDomain,
} from "../models/xamz-target-describe-domain.js";
import {
  xAmzTargetListDomainsSchema,
  type XAmzTargetListDomains,
} from "../models/xamz-target-list-domains.js";
import {
  xAmzTargetUpdateDomainSchema,
  type XAmzTargetUpdateDomain,
} from "../models/xamz-target-update-domain.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class DomainApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Domain
   *
   * @remarks
   * Creates a domain, which is a container for all case data, such as cases, fields, templates and
   * layouts. Each Connect Customer instance can be associated with only one Cases domain. This will
   * not associate your connect instance to Cases domain. Instead, use the Connect Customer
   * CreateIntegrationAssociation API. You need specific IAM permissions to successfully associate
   * the Cases domain. For more information, see Onboard to Cases.
   *
   * @returns Success
   *
   * @throws {@link DomainApi.CreateDomainError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDomain(
    request: DomainApi.CreateDomainRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<CreateDomainResponse, DomainApi.CreateDomainError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi("/domains"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => domainsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createDomainResponseSchema },
        errorFactory: DomainApi.CreateDomainError,
      },
      options,
    );
  }

  /**
   * Create Domain
   *
   * @remarks
   * Creates a domain, which is a container for all customer data, such as customer profile
   * attributes, object types, profile keys, and encryption keys. You can create multiple domains,
   * and each domain can have multiple third-party integrations. Each Connect Customer instance can
   * be associated with only one domain. Multiple Connect Customer instances can be associated with
   * one domain. Use this API or UpdateDomain to enable identity resolution: set Matching to true.
   * To prevent cross-service impersonation when you call this API, see Cross-service confused
   * deputy prevention for sample policies that you should apply. It is not possible to associate a
   * Customer Profiles domain with an Amazon Connect Instance directly from the API. If you would
   * like to create a domain and associate a Customer Profiles domain, use the Amazon Connect admin
   * website. For more information, see Enable Customer Profiles. Each Amazon Connect instance can
   * be associated with only one domain. Multiple Amazon Connect instances can be associated with
   * one domain.
   *
   * @returns Success
   *
   * @throws {@link DomainApi.CreateDomainAmazonConnectServiceDomainApiError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDomainAmazonConnectServiceDomainApi(
    request: DomainApi.CreateDomainAmazonConnectServiceDomainApiRequest,
    options?: RequestOptions,
  ): ApiPromise<ProfileCreateDomainResponse, DomainApi.CreateDomainAmazonConnectServiceDomainApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsRequestCreateDomainSchema)),
        },
      },
      {
        success: { kind: "json", schema: profileCreateDomainResponseSchema },
        errorFactory: DomainApi.CreateDomainAmazonConnectServiceDomainApiError,
      },
      options,
    );
  }

  /**
   * Create Domain
   *
   * @remarks
   * Creates a domain that contains all Amazon Connect Voice ID data, such as speakers, fraudsters,
   * customer audio, and voiceprints. Every domain is created with a default watchlist that
   * fraudsters can be a part of.
   *
   * @returns Success
   *
   * @throws {@link DomainApi.CreateDomainAmazonConnectServiceDomainApiVariantAthcqdError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDomainAmazonConnectServiceDomainApiVariantAthcqd(
    request: DomainApi.CreateDomainAmazonConnectServiceDomainApiVariantAthcqdRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DomainApi.CreateDomainAmazonConnectServiceDomainApiVariantAthcqdError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#CreateDomain"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DomainApi.CreateDomainAmazonConnectServiceDomainApiVariantAthcqdError,
      },
      options,
    );
  }

  /**
   * Delete Domain
   *
   * @remarks
   * Deletes a Cases domain. After deleting your domain you must disassociate the deleted domain
   * from your Connect Customer instance with another API call before being able to use Cases again
   * with this Connect Customer instance. See DeleteIntegrationAssociation.
   *
   * @returns Success
   *
   * @throws {@link DomainApi.DeleteDomainError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDomain(
    request: DomainApi.DeleteDomainRequestParams,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, DomainApi.DeleteDomainError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi("/domains/{domainId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainId", value: request.domainId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: DomainApi.DeleteDomainError,
      },
      options,
    );
  }

  /**
   * Delete Domain
   *
   * @remarks
   * Deletes a specific domain and all of its customer data, such as customer profile attributes and
   * their related objects.
   *
   * @returns Success
   *
   * @throws {@link DomainApi.DeleteDomainAmazonConnectServiceDomainApiError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDomainAmazonConnectServiceDomainApi(
    request: DomainApi.DeleteDomainAmazonConnectServiceDomainApiRequest,
    options?: RequestOptions,
  ): ApiPromise<ProfileDeleteDomainResponse, DomainApi.DeleteDomainAmazonConnectServiceDomainApiError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: profileDeleteDomainResponseSchema },
        errorFactory: DomainApi.DeleteDomainAmazonConnectServiceDomainApiError,
      },
      options,
    );
  }

  /**
   * Delete Domain
   *
   * @remarks
   * Deletes the specified domain from Voice ID.
   *
   * @returns Success
   *
   * @throws {@link DomainApi.DeleteDomainAmazonConnectServiceDomainApiPostError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDomainAmazonConnectServiceDomainApiPost(
    request: DomainApi.DeleteDomainAmazonConnectServiceDomainApiPostRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DomainApi.DeleteDomainAmazonConnectServiceDomainApiPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#DeleteDomain"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteDomainSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DomainApi.DeleteDomainAmazonConnectServiceDomainApiPostError,
      },
      options,
    );
  }

  /**
   * Describe Domain
   *
   * @remarks
   * Describes the specified domain.
   *
   * @returns Success
   *
   * @throws {@link DomainApi.DescribeDomainError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDomain(
    request: DomainApi.DescribeDomainRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DomainApi.DescribeDomainError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#DescribeDomain"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeDomainSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DomainApi.DescribeDomainError,
      },
      options,
    );
  }

  /**
   * Get Domain
   *
   * @remarks
   * Returns information about a specific domain if it exists.
   *
   * @returns Success
   *
   * @throws {@link DomainApi.GetDomainError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDomain(
    request: DomainApi.GetDomainRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDomainResponse, DomainApi.GetDomainError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi("/domains/{domainId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainId", value: request.domainId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDomainResponseSchema },
        errorFactory: DomainApi.GetDomainError,
      },
      options,
    );
  }

  /**
   * Get Domain
   *
   * @remarks
   * Returns information about a specific domain.
   *
   * @returns Success
   *
   * @throws {@link DomainApi.GetDomainAmazonConnectServiceDomainApiError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getDomainAmazonConnectServiceDomainApi(
    request: DomainApi.GetDomainAmazonConnectServiceDomainApiRequest,
    options?: RequestOptions,
  ): ApiPromise<ProfileGetDomainResponse, DomainApi.GetDomainAmazonConnectServiceDomainApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: profileGetDomainResponseSchema },
        errorFactory: DomainApi.GetDomainAmazonConnectServiceDomainApiError,
      },
      options,
    );
  }

  /**
   * List Domains
   *
   * @remarks
   * Returns a list of all the domains for an AWS account that have been created.
   *
   * @returns Success
   *
   * @throws {@link DomainApi.ListDomainsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDomains(
    request: DomainApi.ListDomainsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ProfileListDomainsResponse, DomainApi.ListDomainsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/domains"),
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
        success: { kind: "json", schema: profileListDomainsResponseSchema },
        errorFactory: DomainApi.ListDomainsError,
      },
      options,
    );
  }

  /**
   * List Domains
   *
   * @remarks
   * Lists all the domains in the Amazon Web Services account.
   *
   * @returns Success
   *
   * @throws {@link DomainApi.ListDomainsAmazonConnectServiceDomainApiError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listDomainsAmazonConnectServiceDomainApi(
    request: DomainApi.ListDomainsAmazonConnectServiceDomainApiRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DomainApi.ListDomainsAmazonConnectServiceDomainApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#ListDomains"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListDomainsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DomainApi.ListDomainsAmazonConnectServiceDomainApiError,
      },
      options,
    );
  }

  /**
   * Update Domain
   *
   * @remarks
   * Updates the properties of a domain, including creating or selecting a dead letter queue or an
   * encryption key. After a domain is created, the name can’t be changed. Use this API or
   * CreateDomain to enable identity resolution: set Matching to true. To prevent cross-service
   * impersonation when you call this API, see Cross-service confused deputy prevention for sample
   * policies that you should apply. To add or remove tags on an existing Domain, see
   * TagResource/UntagResource.
   *
   * @returns Success
   *
   * @throws {@link DomainApi.UpdateDomainError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDomain(
    request: DomainApi.UpdateDomainRequestParams,
    options?: RequestOptions,
  ): ApiPromise<UpdateDomainResponse, DomainApi.UpdateDomainError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsRequestUpdateDomainSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateDomainResponseSchema },
        errorFactory: DomainApi.UpdateDomainError,
      },
      options,
    );
  }

  /**
   * Update Domain
   *
   * @remarks
   * Updates the specified domain. This API has clobber behavior, and clears and replaces all
   * attributes. If an optional field, such as 'Description' is not provided, it is removed from the
   * domain.
   *
   * @returns Success
   *
   * @throws {@link DomainApi.UpdateDomainAmazonConnectServiceDomainApiError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDomainAmazonConnectServiceDomainApi(
    request: DomainApi.UpdateDomainAmazonConnectServiceDomainApiRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DomainApi.UpdateDomainAmazonConnectServiceDomainApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#UpdateDomain"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateDomainSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DomainApi.UpdateDomainAmazonConnectServiceDomainApiError,
      },
      options,
    );
  }
}

export namespace DomainApi {
  export type CreateDomainRequestParams = {
    body?: DomainsRequest;
  };

  export class CreateDomainError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"casesConflictException", CasesConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesServiceQuotaExceededException", CasesServiceQuotaExceededException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDomainError> = [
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

  export type CreateDomainAmazonConnectServiceDomainApiRequest = {
    /** The unique name of the domain. */
    domainName: string;
    body?: DomainsRequestCreateDomain;
  };

  export class CreateDomainAmazonConnectServiceDomainApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDomainAmazonConnectServiceDomainApiError> = [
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

  export type CreateDomainAmazonConnectServiceDomainApiVariantAthcqdRequest = {
    xAmzTarget: XAmzTarget;
  };

  export class CreateDomainAmazonConnectServiceDomainApiVariantAthcqdError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDomainAmazonConnectServiceDomainApiVariantAthcqdError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDomainRequestParams = {
    /** The unique identifier of the Cases domain. */
    domainId: string;
  };

  export class DeleteDomainError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"casesConflictException", CasesConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDomainError> = [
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

  export type DeleteDomainAmazonConnectServiceDomainApiRequest = {
    /** The unique name of the domain. */
    domainName: string;
  };

  export class DeleteDomainAmazonConnectServiceDomainApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDomainAmazonConnectServiceDomainApiError> = [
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

  export type DeleteDomainAmazonConnectServiceDomainApiPostRequest = {
    xAmzTarget: XAmzTargetDeleteDomain;
  };

  export class DeleteDomainAmazonConnectServiceDomainApiPostError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDomainAmazonConnectServiceDomainApiPostError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDomainRequestParams = {
    xAmzTarget: XAmzTargetDescribeDomain;
  };

  export class DescribeDomainError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDomainError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetDomainRequest = {
    /** The unique identifier of the Cases domain. */
    domainId: string;
  };

  export class GetDomainError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDomainError> = [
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

  export type GetDomainAmazonConnectServiceDomainApiRequest = {
    /** The unique name of the domain. */
    domainName: string;
  };

  export class GetDomainAmazonConnectServiceDomainApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDomainAmazonConnectServiceDomainApiError> = [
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

  export type ListDomainsRequestParams = {
    /** The pagination token from the previous ListDomain API call. */
    nextToken?: string;
    /** The maximum number of objects returned per page. */
    maxResults?: number;
  };

  export class ListDomainsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDomainsError> = [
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

  export type ListDomainsAmazonConnectServiceDomainApiRequest = {
    xAmzTarget: XAmzTargetListDomains;
  };

  export class ListDomainsAmazonConnectServiceDomainApiError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDomainsAmazonConnectServiceDomainApiError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateDomainRequestParams = {
    /** The unique name of the domain. */
    domainName: string;
    body?: DomainsRequestUpdateDomain;
  };

  export class UpdateDomainError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDomainError> = [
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

  export type UpdateDomainAmazonConnectServiceDomainApiRequest = {
    xAmzTarget: XAmzTargetUpdateDomain;
  };

  export class UpdateDomainAmazonConnectServiceDomainApiError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDomainAmazonConnectServiceDomainApiError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
