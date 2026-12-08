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
import {
  appIntegrationsInvalidRequestExceptionSchema,
  type AppIntegrationsInvalidRequestException,
} from "../models/app-integrations-invalid-request-exception.js";
import {
  appIntegrationsResourceNotFoundExceptionSchema,
  type AppIntegrationsResourceNotFoundException,
} from "../models/app-integrations-resource-not-found-exception.js";
import {
  applicationTypeListApplicationsSchema,
  type ApplicationTypeListApplications,
} from "../models/application-type-list-applications.js";
import {
  applicationsRequestUpdateApplicationSchema,
  type ApplicationsRequestUpdateApplication,
} from "../models/applications-request-update-application.js";
import { applicationsRequestSchema, type ApplicationsRequest } from "../models/applications-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createApplicationResponseSchema,
  type CreateApplicationResponse,
} from "../models/create-application-response.js";
import {
  duplicateResourceExceptionSchema,
  type DuplicateResourceException,
} from "../models/duplicate-resource-exception.js";
import {
  getApplicationResponseSchema,
  type GetApplicationResponse,
} from "../models/get-application-response.js";
import { internalServiceErrorSchema, type InternalServiceError } from "../models/internal-service-error.js";
import {
  listApplicationsResponseSchema,
  type ListApplicationsResponse,
} from "../models/list-applications-response.js";
import {
  resourceQuotaExceededExceptionSchema,
  type ResourceQuotaExceededException,
} from "../models/resource-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class Applications {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Application
   *
   * @remarks
   * Creates and persists an Application resource.
   *
   * @returns Success
   *
   * @throws {@link Applications.CreateApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createApplication(
    request: Applications.CreateApplicationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateApplicationResponse, Applications.CreateApplicationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceApplicationsApi("/applications"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => applicationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createApplicationResponseSchema },
        errorFactory: Applications.CreateApplicationError,
      },
      options,
    );
  }

  /**
   * Delete Application
   *
   * @remarks
   * Deletes an application. If the application has associations, you must delete them first.
   * Alternatively, use the force option to delete the application and remove its associations.
   *
   * @returns Success
   *
   * @throws {@link Applications.DeleteApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteApplication(
    request: Applications.DeleteApplicationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Applications.DeleteApplicationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonConnectServiceApplicationsApi("/applications/{Arn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Arn", value: request.arn, schema: s.string() }],
        query: [{ name: "force", value: request.force, schema: s.optional(s.boolean()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Applications.DeleteApplicationError,
      },
      options,
    );
  }

  /**
   * Get Application
   *
   * @remarks
   * Get an Application resource.
   *
   * @returns Success
   *
   * @throws {@link Applications.GetApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getApplication(
    request: Applications.GetApplicationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetApplicationResponse, Applications.GetApplicationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonConnectServiceApplicationsApi("/applications/{Arn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getApplicationResponseSchema },
        errorFactory: Applications.GetApplicationError,
      },
      options,
    );
  }

  /**
   * List Applications
   *
   * @remarks
   * Lists applications in the account.
   *
   * @returns Success
   *
   * @throws {@link Applications.ListApplicationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listApplications(
    request: Applications.ListApplicationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListApplicationsResponse, Applications.ListApplicationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonConnectServiceApplicationsApi("/applications"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          {
            name: "applicationType",
            value: request.applicationType,
            schema: s.optional(s.lazy(() => applicationTypeListApplicationsSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listApplicationsResponseSchema },
        errorFactory: Applications.ListApplicationsError,
      },
      options,
    );
  }

  /**
   * Update Application
   *
   * @remarks
   * Updates and persists an Application resource.
   *
   * @returns Success
   *
   * @throws {@link Applications.UpdateApplicationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateApplication(
    request: Applications.UpdateApplicationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Applications.UpdateApplicationError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.defaultAmazonConnectServiceApplicationsApi("/applications/{Arn}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "Arn", value: request.arn, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => applicationsRequestUpdateApplicationSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Applications.UpdateApplicationError,
      },
      options,
    );
  }
}

export namespace Applications {
  export type CreateApplicationRequest = {
    body?: ApplicationsRequest;
  };

  export class CreateApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"duplicateResourceException", DuplicateResourceException>
      | Declared<"internalServiceError", InternalServiceError>
      | Declared<"appIntegrationsInvalidRequestException", AppIntegrationsInvalidRequestException>
      | Declared<"resourceQuotaExceededException", ResourceQuotaExceededException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateApplicationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "duplicateResourceException",
        decode: { kind: "json", schema: duplicateResourceExceptionSchema },
      },
      { on: 500, kind: "internalServiceError", decode: { kind: "json", schema: internalServiceErrorSchema } },
      {
        on: 400,
        kind: "appIntegrationsInvalidRequestException",
        decode: { kind: "json", schema: appIntegrationsInvalidRequestExceptionSchema },
      },
      {
        on: 429,
        kind: "resourceQuotaExceededException",
        decode: { kind: "json", schema: resourceQuotaExceededExceptionSchema },
      },
    ];
  }

  export type DeleteApplicationRequest = {
    /** The Amazon Resource Name (ARN) of the Application. */
    arn: string;
    /**
     * Specifies whether to delete the application even if it still has application associations. If
     * true, the operation removes the application and its associations. If false or absent, the
     * delete fails when associations exist. Setting this parameter to true permanently removes all
     * of the application's associations. Doing so might impact other resources that rely on and
     * reference the application. This action can't be undone.
     */
    force?: boolean;
  };

  export class DeleteApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceError", InternalServiceError>
      | Declared<"appIntegrationsInvalidRequestException", AppIntegrationsInvalidRequestException>
      | Declared<"appIntegrationsResourceNotFoundException", AppIntegrationsResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteApplicationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 500, kind: "internalServiceError", decode: { kind: "json", schema: internalServiceErrorSchema } },
      {
        on: 400,
        kind: "appIntegrationsInvalidRequestException",
        decode: { kind: "json", schema: appIntegrationsInvalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "appIntegrationsResourceNotFoundException",
        decode: { kind: "json", schema: appIntegrationsResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetApplicationRequest = {
    /** The Amazon Resource Name (ARN) of the Application. */
    arn: string;
  };

  export class GetApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceError", InternalServiceError>
      | Declared<"appIntegrationsInvalidRequestException", AppIntegrationsInvalidRequestException>
      | Declared<"appIntegrationsResourceNotFoundException", AppIntegrationsResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetApplicationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 500, kind: "internalServiceError", decode: { kind: "json", schema: internalServiceErrorSchema } },
      {
        on: 400,
        kind: "appIntegrationsInvalidRequestException",
        decode: { kind: "json", schema: appIntegrationsInvalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "appIntegrationsResourceNotFoundException",
        decode: { kind: "json", schema: appIntegrationsResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListApplicationsRequest = {
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
    /** The type of application. */
    applicationType?: ApplicationTypeListApplications;
  };

  export class ListApplicationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceError", InternalServiceError>
      | Declared<"appIntegrationsInvalidRequestException", AppIntegrationsInvalidRequestException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListApplicationsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 500, kind: "internalServiceError", decode: { kind: "json", schema: internalServiceErrorSchema } },
      {
        on: 400,
        kind: "appIntegrationsInvalidRequestException",
        decode: { kind: "json", schema: appIntegrationsInvalidRequestExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateApplicationRequest = {
    /** The Amazon Resource Name (ARN) of the Application. */
    arn: string;
    body?: ApplicationsRequestUpdateApplication;
  };

  export class UpdateApplicationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServiceError", InternalServiceError>
      | Declared<"appIntegrationsInvalidRequestException", AppIntegrationsInvalidRequestException>
      | Declared<"appIntegrationsResourceNotFoundException", AppIntegrationsResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateApplicationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      { on: 500, kind: "internalServiceError", decode: { kind: "json", schema: internalServiceErrorSchema } },
      {
        on: 400,
        kind: "appIntegrationsInvalidRequestException",
        decode: { kind: "json", schema: appIntegrationsInvalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "appIntegrationsResourceNotFoundException",
        decode: { kind: "json", schema: appIntegrationsResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }
}
