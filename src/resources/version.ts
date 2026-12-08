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
  contactFlowModulesVersionRequestSchema,
  type ContactFlowModulesVersionRequest,
} from "../models/contact-flow-modules-version-request.js";
import {
  contactFlowsVersionRequestSchema,
  type ContactFlowsVersionRequest,
} from "../models/contact-flows-version-request.js";
import {
  createContactFlowModuleVersionResponseSchema,
  type CreateContactFlowModuleVersionResponse,
} from "../models/create-contact-flow-module-version-response.js";
import {
  createContactFlowVersionResponseSchema,
  type CreateContactFlowVersionResponse,
} from "../models/create-contact-flow-version-response.js";
import {
  createViewVersionResponseSchema,
  type CreateViewVersionResponse,
} from "../models/create-view-version-response.js";
import {
  internalServiceExceptionSchema,
  type InternalServiceException,
} from "../models/internal-service-exception.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import {
  listContactFlowModuleVersionsResponseSchema,
  type ListContactFlowModuleVersionsResponse,
} from "../models/list-contact-flow-module-versions-response.js";
import {
  listContactFlowVersionsResponseSchema,
  type ListContactFlowVersionsResponse,
} from "../models/list-contact-flow-versions-response.js";
import {
  listEvaluationFormVersionsResponseSchema,
  type ListEvaluationFormVersionsResponse,
} from "../models/list-evaluation-form-versions-response.js";
import {
  listViewVersionsResponseSchema,
  type ListViewVersionsResponse,
} from "../models/list-view-versions-response.js";
import {
  resourceInUseExceptionSchema,
  type ResourceInUseException,
} from "../models/resource-in-use-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import { viewsVersionsRequestSchema, type ViewsVersionsRequest } from "../models/views-versions-request.js";
import type { Servers } from "../servers.js";

export class Version {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Contact Flow Module Version
   *
   * @remarks
   * Creates an immutable snapshot of a contact flow module, preserving its content and settings at
   * a specific point in time for version control and rollback capabilities.
   *
   * @returns Success
   *
   * @throws {@link Version.CreateContactFlowModuleVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createContactFlowModuleVersion(
    request: Version.CreateContactFlowModuleVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateContactFlowModuleVersionResponse, Version.CreateContactFlowModuleVersionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/contact-flow-modules/{InstanceId}/{ContactFlowModuleId}/version",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ContactFlowModuleId", value: request.contactFlowModuleId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactFlowModulesVersionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createContactFlowModuleVersionResponseSchema },
        errorFactory: Version.CreateContactFlowModuleVersionError,
      },
      options,
    );
  }

  /**
   * Create Contact Flow Version
   *
   * @remarks
   * Publishes a new version of the flow provided. Versions are immutable and monotonically
   * increasing. If the FlowContentSha256 provided is different from the FlowContentSha256 of the
   * $LATEST published flow content, then an error is returned.
   *
   * @returns Success
   *
   * @throws {@link Version.CreateContactFlowVersionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createContactFlowVersion(
    request: Version.CreateContactFlowVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateContactFlowVersionResponse, Version.CreateContactFlowVersionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/contact-flows/{InstanceId}/{ContactFlowId}/version"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ContactFlowId", value: request.contactFlowId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactFlowsVersionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createContactFlowVersionResponseSchema },
        errorFactory: Version.CreateContactFlowVersionError,
      },
      options,
    );
  }

  /**
   * Create View Version
   *
   * @remarks
   * Publishes a new version of the view identifier. Versions are immutable and monotonically
   * increasing. It returns the highest version if there is no change in content compared to that
   * version. An error is displayed if the supplied ViewContentSha256 is different from the
   * ViewContentSha256 of the $LATEST alias.
   *
   * @returns Success
   *
   * @throws {@link Version.CreateViewVersionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createViewVersion(
    request: Version.CreateViewVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateViewVersionResponse, Version.CreateViewVersionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/views/{InstanceId}/{ViewId}/versions"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ViewId", value: request.viewId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => viewsVersionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createViewVersionResponseSchema },
        errorFactory: Version.CreateViewVersionError,
      },
      options,
    );
  }

  /**
   * Delete Contact Flow Module Version
   *
   * @remarks
   * Removes a specific version of a contact flow module.
   *
   * @returns Success
   *
   * @throws {@link Version.DeleteContactFlowModuleVersionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteContactFlowModuleVersion(
    request: Version.DeleteContactFlowModuleVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Version.DeleteContactFlowModuleVersionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/contact-flow-modules/{InstanceId}/{ContactFlowModuleId}/version/{ContactFlowModuleVersion}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ContactFlowModuleId", value: request.contactFlowModuleId, schema: s.string() },
          { name: "ContactFlowModuleVersion", value: request.contactFlowModuleVersion, schema: s.int() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Version.DeleteContactFlowModuleVersionError,
      },
      options,
    );
  }

  /**
   * Delete Contact Flow Version
   *
   * @remarks
   * Deletes the particular version specified in flow version identifier.
   *
   * @returns Success
   *
   * @throws {@link Version.DeleteContactFlowVersionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteContactFlowVersion(
    request: Version.DeleteContactFlowVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Version.DeleteContactFlowVersionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/contact-flows/{InstanceId}/{ContactFlowId}/version/{ContactFlowVersion}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ContactFlowId", value: request.contactFlowId, schema: s.string() },
          { name: "ContactFlowVersion", value: request.contactFlowVersion, schema: s.int() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Version.DeleteContactFlowVersionError,
      },
      options,
    );
  }

  /**
   * Delete View Version
   *
   * @remarks
   * Deletes the particular version specified in ViewVersion identifier.
   *
   * @returns Success
   *
   * @throws {@link Version.DeleteViewVersionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteViewVersion(
    request: Version.DeleteViewVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Version.DeleteViewVersionError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/views/{InstanceId}/{ViewId}/versions/{ViewVersion}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ViewId", value: request.viewId, schema: s.string() },
          { name: "ViewVersion", value: request.viewVersion, schema: s.int() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Version.DeleteViewVersionError,
      },
      options,
    );
  }

  /**
   * List Contact Flow Module Versions
   *
   * @remarks
   * Retrieves a paginated list of all versions for a specific contact flow module.
   *
   * @returns Success
   *
   * @throws {@link Version.ListContactFlowModuleVersionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listContactFlowModuleVersions(
    request: Version.ListContactFlowModuleVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListContactFlowModuleVersionsResponse, Version.ListContactFlowModuleVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/contact-flow-modules/{InstanceId}/{ContactFlowModuleId}/versions",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ContactFlowModuleId", value: request.contactFlowModuleId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listContactFlowModuleVersionsResponseSchema },
        errorFactory: Version.ListContactFlowModuleVersionsError,
      },
      options,
    );
  }

  /**
   * List Contact Flow Versions
   *
   * @remarks
   * Returns all the available versions for the specified Connect Customer instance and flow
   * identifier.
   *
   * @returns Success
   *
   * @throws {@link Version.ListContactFlowVersionsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listContactFlowVersions(
    request: Version.ListContactFlowVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListContactFlowVersionsResponse, Version.ListContactFlowVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contact-flows/{InstanceId}/{ContactFlowId}/versions"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ContactFlowId", value: request.contactFlowId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listContactFlowVersionsResponseSchema },
        errorFactory: Version.ListContactFlowVersionsError,
      },
      options,
    );
  }

  /**
   * List Evaluation Form Versions
   *
   * @remarks
   * Lists versions of an evaluation form in the specified Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link Version.ListEvaluationFormVersionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEvaluationFormVersions(
    request: Version.ListEvaluationFormVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListEvaluationFormVersionsResponse, Version.ListEvaluationFormVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/evaluation-forms/{InstanceId}/{EvaluationFormId}/versions"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "EvaluationFormId", value: request.evaluationFormId, schema: s.string() },
        ],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listEvaluationFormVersionsResponseSchema },
        errorFactory: Version.ListEvaluationFormVersionsError,
      },
      options,
    );
  }

  /**
   * List View Versions
   *
   * @remarks
   * Returns all the available versions for the specified Connect Customer instance and view
   * identifier. Results will be sorted from highest to lowest.
   *
   * @returns Success
   *
   * @throws {@link Version.ListViewVersionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listViewVersions(
    request: Version.ListViewVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListViewVersionsResponse, Version.ListViewVersionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/views/{InstanceId}/{ViewId}/versions"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ViewId", value: request.viewId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listViewVersionsResponseSchema },
        errorFactory: Version.ListViewVersionsError,
      },
      options,
    );
  }
}

export namespace Version {
  export type CreateContactFlowModuleVersionRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the flow module. */
    contactFlowModuleId: string;
    body?: ContactFlowModulesVersionRequest;
  };

  export class CreateContactFlowModuleVersionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateContactFlowModuleVersionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type CreateContactFlowVersionRequest = {
    /** The identifier of the Connect Customer instance. */
    instanceId: string;
    /** The identifier of the flow. */
    contactFlowId: string;
    body?: ContactFlowsVersionRequest;
  };

  export class CreateContactFlowVersionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateContactFlowVersionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
    ];
  }

  export type CreateViewVersionRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instanceId in the ARN of
     * the instance.
     */
    instanceId: string;
    /** The identifier of the view. Both ViewArn and ViewId can be used. */
    viewId: string;
    body?: ViewsVersionsRequest;
  };

  export class CreateViewVersionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceInUseException", ResourceInUseException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateViewVersionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 409,
        kind: "resourceInUseException",
        decode: { kind: "json", schema: resourceInUseExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type DeleteContactFlowModuleVersionRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the flow module. */
    contactFlowModuleId: string;
    /** The version of the flow module to delete. */
    contactFlowModuleVersion: number;
  };

  export class DeleteContactFlowModuleVersionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteContactFlowModuleVersionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeleteContactFlowVersionRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the flow. */
    contactFlowId: string;
    /** The identifier of the flow version. */
    contactFlowVersion: number;
  };

  export class DeleteContactFlowVersionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteContactFlowVersionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeleteViewVersionRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instanceId in the ARN of
     * the instance.
     */
    instanceId: string;
    /** The identifier of the view. Both ViewArn and ViewId can be used. */
    viewId: string;
    /** The version number of the view. */
    viewVersion: number;
  };

  export class DeleteViewVersionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceInUseException", ResourceInUseException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteViewVersionError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 409,
        kind: "resourceInUseException",
        decode: { kind: "json", schema: resourceInUseExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }

  export type ListContactFlowModuleVersionsRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the flow module. */
    contactFlowModuleId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListContactFlowModuleVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListContactFlowModuleVersionsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListContactFlowVersionsRequest = {
    /** The identifier of the Connect Customer instance. */
    instanceId: string;
    /** The identifier of the flow. */
    contactFlowId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. The default MaxResult size is 100. */
    maxResults?: number;
  };

  export class ListContactFlowVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListContactFlowVersionsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListEvaluationFormVersionsRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The unique identifier for the evaluation form. */
    evaluationFormId: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
  };

  export class ListEvaluationFormVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEvaluationFormVersionsError> = [
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListViewVersionsRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instanceId in the ARN of
     * the instance.
     */
    instanceId: string;
    /** The identifier of the view. Both ViewArn and ViewId can be used. */
    viewId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. The default MaxResult size is 100. */
    maxResults?: number;
  };

  export class ListViewVersionsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListViewVersionsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      {
        on: 429,
        kind: "tooManyRequestsException",
        decode: { kind: "json", schema: tooManyRequestsExceptionSchema },
      },
    ];
  }
}
