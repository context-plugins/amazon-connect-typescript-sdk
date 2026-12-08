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
  connectCampaignsAccessDeniedExceptionSchema,
  type ConnectCampaignsAccessDeniedException,
} from "../models/connect-campaigns-access-denied-exception.js";
import {
  connectCampaignsConflictExceptionSchema,
  type ConnectCampaignsConflictException,
} from "../models/connect-campaigns-conflict-exception.js";
import {
  connectCampaignsInternalServerExceptionSchema,
  type ConnectCampaignsInternalServerException,
} from "../models/connect-campaigns-internal-server-exception.js";
import {
  connectCampaignsResourceNotFoundExceptionSchema,
  type ConnectCampaignsResourceNotFoundException,
} from "../models/connect-campaigns-resource-not-found-exception.js";
import {
  connectCampaignsThrottlingExceptionSchema,
  type ConnectCampaignsThrottlingException,
} from "../models/connect-campaigns-throttling-exception.js";
import {
  connectCampaignsValidationExceptionSchema,
  type ConnectCampaignsValidationException,
} from "../models/connect-campaigns-validation-exception.js";
import {
  deleteIntegrationResponseSchema,
  type DeleteIntegrationResponse,
} from "../models/delete-integration-response.js";
import {
  domainsIntegrationsDeleteRequestSchema,
  type DomainsIntegrationsDeleteRequest,
} from "../models/domains-integrations-delete-request.js";
import {
  domainsIntegrationsRequestPutIntegrationSchema,
  type DomainsIntegrationsRequestPutIntegration,
} from "../models/domains-integrations-request-put-integration.js";
import {
  domainsIntegrationsRequestSchema,
  type DomainsIntegrationsRequest,
} from "../models/domains-integrations-request.js";
import {
  getIntegrationResponseSchema,
  type GetIntegrationResponse,
} from "../models/get-integration-response.js";
import { integrationsRequestSchema, type IntegrationsRequest } from "../models/integrations-request.js";
import {
  listAccountIntegrationsResponseSchema,
  type ListAccountIntegrationsResponse,
} from "../models/list-account-integrations-response.js";
import {
  listConnectInstanceIntegrationsResponseSchema,
  type ListConnectInstanceIntegrationsResponse,
} from "../models/list-connect-instance-integrations-response.js";
import {
  listIntegrationsResponseSchema,
  type ListIntegrationsResponse,
} from "../models/list-integrations-response.js";
import {
  profileInternalServerExceptionSchema,
  type ProfileInternalServerException,
} from "../models/profile-internal-server-exception.js";
import {
  profileResourceNotFoundExceptionSchema,
  type ProfileResourceNotFoundException,
} from "../models/profile-resource-not-found-exception.js";
import {
  putIntegrationResponseSchema,
  type PutIntegrationResponse,
} from "../models/put-integration-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  v2ConnectInstanceIntegrationsDeleteRequestSchema,
  type V2ConnectInstanceIntegrationsDeleteRequest,
} from "../models/v2-connect-instance-integrations-delete-request.js";
import {
  v2ConnectInstanceIntegrationsRequestSchema,
  type V2ConnectInstanceIntegrationsRequest,
} from "../models/v2-connect-instance-integrations-request.js";
import type { Servers } from "../servers.js";

export class Integrations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Connect Instance Integration
   *
   * @remarks
   * Delete the integration for the specified Amazon Connect instance.
   *
   * @returns Success
   *
   * @throws {@link Integrations.DeleteConnectInstanceIntegrationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteConnectInstanceIntegration(
    request: Integrations.DeleteConnectInstanceIntegrationRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Integrations.DeleteConnectInstanceIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi(
          "/v2/connect-instance/{connectInstanceId}/integrations/delete",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "connectInstanceId", value: request.connectInstanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2ConnectInstanceIntegrationsDeleteRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Integrations.DeleteConnectInstanceIntegrationError,
      },
      options,
    );
  }

  /**
   * Delete Integration
   *
   * @remarks
   * Removes an integration from a specific domain.
   *
   * @returns Success
   *
   * @throws {@link Integrations.DeleteIntegrationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteIntegration(
    request: Integrations.DeleteIntegrationRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteIntegrationResponse, Integrations.DeleteIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/integrations/delete"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsIntegrationsDeleteRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: deleteIntegrationResponseSchema },
        errorFactory: Integrations.DeleteIntegrationError,
      },
      options,
    );
  }

  /**
   * Get Integration
   *
   * @remarks
   * Returns an integration for a domain.
   *
   * @returns Success
   *
   * @throws {@link Integrations.GetIntegrationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIntegration(
    request: Integrations.GetIntegrationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetIntegrationResponse, Integrations.GetIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/integrations"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsIntegrationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getIntegrationResponseSchema },
        errorFactory: Integrations.GetIntegrationError,
      },
      options,
    );
  }

  /**
   * List Account Integrations
   *
   * @remarks
   * Lists all of the integrations associated to a specific URI in the AWS account.
   *
   * @returns Success
   *
   * @throws {@link Integrations.ListAccountIntegrationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAccountIntegrations(
    request: Integrations.ListAccountIntegrationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListAccountIntegrationsResponse, Integrations.ListAccountIntegrationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary("/integrations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "next-token", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "max-results", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "include-hidden", value: request.includeHidden, schema: s.optional(s.boolean()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => integrationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listAccountIntegrationsResponseSchema },
        errorFactory: Integrations.ListAccountIntegrationsError,
      },
      options,
    );
  }

  /**
   * List Connect Instance Integrations
   *
   * @remarks
   * Provides summary information about the integration under the specified Connect instance.
   *
   * @returns Success
   *
   * @throws {@link Integrations.ListConnectInstanceIntegrationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listConnectInstanceIntegrations(
    request: Integrations.ListConnectInstanceIntegrationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListConnectInstanceIntegrationsResponse, Integrations.ListConnectInstanceIntegrationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi(
          "/v2/connect-instance/{connectInstanceId}/integrations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "connectInstanceId", value: request.connectInstanceId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listConnectInstanceIntegrationsResponseSchema },
        errorFactory: Integrations.ListConnectInstanceIntegrationsError,
      },
      options,
    );
  }

  /**
   * List Integrations
   *
   * @remarks
   * Lists all of the integrations in your domain.
   *
   * @returns Success
   *
   * @throws {@link Integrations.ListIntegrationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listIntegrations(
    request: Integrations.ListIntegrationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListIntegrationsResponse, Integrations.ListIntegrationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/integrations"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [
          { name: "next-token", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "max-results", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "include-hidden", value: request.includeHidden, schema: s.optional(s.boolean()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listIntegrationsResponseSchema },
        errorFactory: Integrations.ListIntegrationsError,
      },
      options,
    );
  }

  /**
   * Put Connect Instance Integration
   *
   * @remarks
   * Put or update the integration for the specified Amazon Connect instance.
   *
   * @returns Success
   *
   * @throws {@link Integrations.PutConnectInstanceIntegrationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putConnectInstanceIntegration(
    request: Integrations.PutConnectInstanceIntegrationRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Integrations.PutConnectInstanceIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi(
          "/v2/connect-instance/{connectInstanceId}/integrations",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "connectInstanceId", value: request.connectInstanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2ConnectInstanceIntegrationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Integrations.PutConnectInstanceIntegrationError,
      },
      options,
    );
  }

  /**
   * Put Integration
   *
   * @remarks
   * Adds an integration between the service and a third-party service, which includes Amazon
   * AppFlow and Amazon Connect. An integration can belong to only one domain. To add or remove tags
   * on an existing Integration, see TagResource / UntagResource.
   *
   * @returns Success
   *
   * @throws {@link Integrations.PutIntegrationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putIntegration(
    request: Integrations.PutIntegrationRequest,
    options?: RequestOptions,
  ): ApiPromise<PutIntegrationResponse, Integrations.PutIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/integrations"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsIntegrationsRequestPutIntegrationSchema)),
        },
      },
      {
        success: { kind: "json", schema: putIntegrationResponseSchema },
        errorFactory: Integrations.PutIntegrationError,
      },
      options,
    );
  }
}

export namespace Integrations {
  export type DeleteConnectInstanceIntegrationRequest = {
    connectInstanceId: string;
    body?: V2ConnectInstanceIntegrationsDeleteRequest;
  };

  export class DeleteConnectInstanceIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsThrottlingException", ConnectCampaignsThrottlingException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConnectInstanceIntegrationError> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "connectCampaignsThrottlingException",
        decode: { kind: "json", schema: connectCampaignsThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type DeleteIntegrationRequest = {
    /** The unique name of the domain. */
    domainName: string;
    body?: DomainsIntegrationsDeleteRequest;
  };

  export class DeleteIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIntegrationError> = [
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

  export type GetIntegrationRequest = {
    /** The unique name of the domain. */
    domainName: string;
    body?: DomainsIntegrationsRequest;
  };

  export class GetIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIntegrationError> = [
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

  export type ListAccountIntegrationsRequest = {
    /** The pagination token from the previous ListAccountIntegrations API call. */
    nextToken?: string;
    /** The maximum number of objects returned per page. */
    maxResults?: number;
    /** Boolean to indicate if hidden integration should be returned. Defaults to False. */
    includeHidden?: boolean;
    body?: IntegrationsRequest;
  };

  export class ListAccountIntegrationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAccountIntegrationsError> = [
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

  export type ListConnectInstanceIntegrationsRequest = {
    connectInstanceId: string;
    maxResults?: number;
    nextToken?: string;
  };

  export class ListConnectInstanceIntegrationsError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsThrottlingException", ConnectCampaignsThrottlingException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListConnectInstanceIntegrationsError> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "connectCampaignsThrottlingException",
        decode: { kind: "json", schema: connectCampaignsThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type ListIntegrationsRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The pagination token from the previous ListIntegrations API call. */
    nextToken?: string;
    /** The maximum number of objects returned per page. */
    maxResults?: number;
    /** Boolean to indicate if hidden integration should be returned. Defaults to False. */
    includeHidden?: boolean;
  };

  export class ListIntegrationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIntegrationsError> = [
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

  export type PutConnectInstanceIntegrationRequest = {
    connectInstanceId: string;
    body?: V2ConnectInstanceIntegrationsRequest;
  };

  export class PutConnectInstanceIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsConflictException", ConnectCampaignsConflictException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsThrottlingException", ConnectCampaignsThrottlingException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutConnectInstanceIntegrationError> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "connectCampaignsConflictException",
        decode: { kind: "json", schema: connectCampaignsConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "connectCampaignsThrottlingException",
        decode: { kind: "json", schema: connectCampaignsThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type PutIntegrationRequest = {
    /** The unique name of the domain. */
    domainName: string;
    body?: DomainsIntegrationsRequestPutIntegration;
  };

  export class PutIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutIntegrationError> = [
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
