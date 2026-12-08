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
import { createViewResponseSchema, type CreateViewResponse } from "../models/create-view-response.js";
import { describeViewResponseSchema, type DescribeViewResponse } from "../models/describe-view-response.js";
import {
  duplicateResourceExceptionSchema,
  type DuplicateResourceException,
} from "../models/duplicate-resource-exception.js";
import {
  internalServiceExceptionSchema,
  type InternalServiceException,
} from "../models/internal-service-exception.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import { listViewsResponseSchema, type ListViewsResponse } from "../models/list-views-response.js";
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
import {
  tooManyRequestsExceptionSchema,
  type TooManyRequestsException,
} from "../models/too-many-requests-exception.js";
import { typeListViewsSchema, type TypeListViews } from "../models/type-list-views.js";
import {
  updateViewContentResponseSchema,
  type UpdateViewContentResponse,
} from "../models/update-view-content-response.js";
import {
  viewsRequestUpdateViewContentSchema,
  type ViewsRequestUpdateViewContent,
} from "../models/views-request-update-view-content.js";
import { viewsRequestSchema, type ViewsRequest } from "../models/views-request.js";
import type { Servers } from "../servers.js";

export class Views {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create View
   *
   * @remarks
   * Creates a new view with the possible status of SAVED or PUBLISHED. The views will have a unique
   * name for each connect instance. It performs basic content validation if the status is SAVED or
   * full content validation if the status is set to PUBLISHED. An error is returned if validation
   * fails. It associates either the $SAVED qualifier or both of the $SAVED and $LATEST qualifiers
   * with the provided view content based on the status. The view is idempotent if ClientToken is
   * provided.
   *
   * @returns Success
   *
   * @throws {@link Views.CreateViewError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createView(
    request: Views.CreateViewRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateViewResponse, Views.CreateViewError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/views/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => viewsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createViewResponseSchema },
        errorFactory: Views.CreateViewError,
      },
      options,
    );
  }

  /**
   * Delete View
   *
   * @remarks
   * Deletes the view entirely. It deletes the view and all associated qualifiers (versions and
   * aliases).
   *
   * @returns Success
   *
   * @throws {@link Views.DeleteViewError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteView(
    request: Views.DeleteViewRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Views.DeleteViewError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/views/{InstanceId}/{ViewId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ViewId", value: request.viewId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Views.DeleteViewError,
      },
      options,
    );
  }

  /**
   * Describe View
   *
   * @remarks
   * Retrieves the view for the specified Connect Customer instance and view identifier. The view
   * identifier can be supplied as a ViewId or ARN. $SAVED needs to be supplied if a view is
   * unpublished. The view identifier can contain an optional qualifier, for example, :$SAVED, which
   * is either an actual version number or an Connect Customer managed qualifier $SAVED | $LATEST.
   * If it is not supplied, then $LATEST is assumed for customer managed views and an error is
   * returned if there is no published content available. Version 1 is assumed for Amazon Web
   * Services managed views.
   *
   * @returns Success
   *
   * @throws {@link Views.DescribeView2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeView2(
    request: Views.DescribeView2Request,
    options?: RequestOptions,
  ): ApiPromise<DescribeViewResponse, Views.DescribeView2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/views/{InstanceId}/{ViewId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ViewId", value: request.viewId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeViewResponseSchema },
        errorFactory: Views.DescribeView2Error,
      },
      options,
    );
  }

  /**
   * List Views
   *
   * @remarks
   * Returns views in the given instance. Results are sorted primarily by type, and secondarily by
   * name.
   *
   * @returns Success
   *
   * @throws {@link Views.ListViewsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listViews(
    request: Views.ListViewsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListViewsResponse, Views.ListViewsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/views/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "type", value: request.type, schema: s.optional(s.lazy(() => typeListViewsSchema)) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listViewsResponseSchema },
        errorFactory: Views.ListViewsError,
      },
      options,
    );
  }

  /**
   * Update View Content
   *
   * @remarks
   * Updates the view content of the given view identifier in the specified Connect Customer
   * instance. It performs content validation if Status is set to SAVED and performs full content
   * validation if Status is PUBLISHED. Note that the $SAVED alias' content will always be updated,
   * but the $LATEST alias' content will only be updated if Status is PUBLISHED.
   *
   * @returns Success
   *
   * @throws {@link Views.UpdateViewContentError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateViewContent(
    request: Views.UpdateViewContentRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateViewContentResponse, Views.UpdateViewContentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/views/{InstanceId}/{ViewId}"),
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
          schema: s.optional(s.lazy(() => viewsRequestUpdateViewContentSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateViewContentResponseSchema },
        errorFactory: Views.UpdateViewContentError,
      },
      options,
    );
  }
}

export namespace Views {
  export type CreateViewRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instanceId in the ARN of
     * the instance.
     */
    instanceId: string;
    body?: ViewsRequest;
  };

  export class CreateViewError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"duplicateResourceException", DuplicateResourceException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateViewError> = [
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

  export type DeleteViewRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instanceId in the ARN of
     * the instance.
     */
    instanceId: string;
    /** The identifier of the view. Both ViewArn and ViewId can be used. */
    viewId: string;
  };

  export class DeleteViewError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceInUseException", ResourceInUseException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteViewError> = [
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

  export type DescribeView2Request = {
    /**
     * The identifier of the Connect Customer instance. You can find the instanceId in the ARN of
     * the instance.
     */
    instanceId: string;
    /** The ViewId of the view. This must be an ARN for Amazon Web Services managed views. */
    viewId: string;
  };

  export class DescribeView2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeView2Error> = [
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

  export type ListViewsRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instanceId in the ARN of
     * the instance.
     */
    instanceId: string;
    /** The type of the view. */
    type?: TypeListViews;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. The default MaxResult size is 100. */
    maxResults?: number;
  };

  export class ListViewsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListViewsError> = [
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

  export type UpdateViewContentRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instanceId in the ARN of
     * the instance.
     */
    instanceId: string;
    /** The identifier of the view. Both ViewArn and ViewId can be used. */
    viewId: string;
    body?: ViewsRequestUpdateViewContent;
  };

  export class UpdateViewContentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceInUseException", ResourceInUseException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"tooManyRequestsException", TooManyRequestsException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateViewContentError> = [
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
}
