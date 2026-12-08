import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createTaskTemplateResponseSchema,
  type CreateTaskTemplateResponse,
} from "../models/create-task-template-response.js";
import {
  getTaskTemplateResponseSchema,
  type GetTaskTemplateResponse,
} from "../models/get-task-template-response.js";
import {
  instanceTaskTemplateRequestUpdateTaskTemplateSchema,
  type InstanceTaskTemplateRequestUpdateTaskTemplate,
} from "../models/instance-task-template-request-update-task-template.js";
import {
  instanceTaskTemplateRequestSchema,
  type InstanceTaskTemplateRequest,
} from "../models/instance-task-template-request.js";
import {
  internalServiceExceptionSchema,
  type InternalServiceException,
} from "../models/internal-service-exception.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import {
  listTaskTemplatesResponseSchema,
  type ListTaskTemplatesResponse,
} from "../models/list-task-templates-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  statusListTaskTemplatesSchema,
  type StatusListTaskTemplates,
} from "../models/status-list-task-templates.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateTaskTemplateResponseSchema,
  type UpdateTaskTemplateResponse,
} from "../models/update-task-template-response.js";
import type { Servers } from "../servers.js";

export class TaskApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Task Template
   *
   * @remarks
   * Creates a new task template in the specified Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link TaskApi.CreateTaskTemplateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createTaskTemplate(
    request: TaskApi.CreateTaskTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateTaskTemplateResponse, TaskApi.CreateTaskTemplateError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/task/template"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => instanceTaskTemplateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createTaskTemplateResponseSchema },
        errorFactory: TaskApi.CreateTaskTemplateError,
      },
      options,
    );
  }

  /**
   * Delete Task Template
   *
   * @remarks
   * Deletes the task template.
   *
   * @returns Success
   *
   * @throws {@link TaskApi.DeleteTaskTemplateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteTaskTemplate(
    request: TaskApi.DeleteTaskTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, TaskApi.DeleteTaskTemplateError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/task/template/{TaskTemplateId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "TaskTemplateId", value: request.taskTemplateId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: TaskApi.DeleteTaskTemplateError,
      },
      options,
    );
  }

  /**
   * Get Task Template
   *
   * @remarks
   * Gets details about a specific task template in the specified Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link TaskApi.GetTaskTemplateError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTaskTemplate(
    request: TaskApi.GetTaskTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<GetTaskTemplateResponse, TaskApi.GetTaskTemplateError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/task/template/{TaskTemplateId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "TaskTemplateId", value: request.taskTemplateId, schema: s.string() },
        ],
        query: [{ name: "snapshotVersion", value: request.snapshotVersion, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getTaskTemplateResponseSchema },
        errorFactory: TaskApi.GetTaskTemplateError,
      },
      options,
    );
  }

  /**
   * List Task Templates
   *
   * @remarks
   * Lists task templates for the specified Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link TaskApi.ListTaskTemplatesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTaskTemplates(
    request: TaskApi.ListTaskTemplatesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListTaskTemplatesResponse, TaskApi.ListTaskTemplatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/task/template"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusListTaskTemplatesSchema)),
          },
          { name: "name", value: request.name, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listTaskTemplatesResponseSchema },
        errorFactory: TaskApi.ListTaskTemplatesError,
      },
      options,
    );
  }

  /**
   * Update Task Template
   *
   * @remarks
   * Updates details about a specific task template in the specified Connect Customer instance. This
   * operation does not support partial updates. Instead it does a full update of template content.
   *
   * @returns Success
   *
   * @throws {@link TaskApi.UpdateTaskTemplateError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateTaskTemplate(
    request: TaskApi.UpdateTaskTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateTaskTemplateResponse, TaskApi.UpdateTaskTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/instance/{InstanceId}/task/template/{TaskTemplateId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "TaskTemplateId", value: request.taskTemplateId, schema: s.string() },
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => instanceTaskTemplateRequestUpdateTaskTemplateSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateTaskTemplateResponseSchema },
        errorFactory: TaskApi.UpdateTaskTemplateError,
      },
      options,
    );
  }
}

export namespace TaskApi {
  export type CreateTaskTemplateRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: InstanceTaskTemplateRequest;
  };

  export class CreateTaskTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTaskTemplateError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeleteTaskTemplateRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** A unique identifier for the task template. */
    taskTemplateId: string;
  };

  export class DeleteTaskTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTaskTemplateError> = [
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

  export type GetTaskTemplateRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** A unique identifier for the task template. */
    taskTemplateId: string;
    /**
     * The system generated version of a task template that is associated with a task, when the task
     * is created.
     */
    snapshotVersion?: string;
  };

  export class GetTaskTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTaskTemplateError> = [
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

  export type ListTaskTemplatesRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results. It is not expected that you set this
     * because the value returned in the previous response is always null.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. It is not expected that you set this. */
    maxResults?: number;
    /**
     * Marks a template as ACTIVE or INACTIVE for a task to refer to it. Tasks can only be created
     * from ACTIVE templates. If a template is marked as INACTIVE, then a task that refers to this
     * template cannot be created.
     */
    status?: StatusListTaskTemplates;
    /** The name of the task template. */
    name?: string;
  };

  export class ListTaskTemplatesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListTaskTemplatesError> = [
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

  export type UpdateTaskTemplateRequest = {
    /** A unique identifier for the task template. */
    taskTemplateId: string;
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: InstanceTaskTemplateRequestUpdateTaskTemplate;
  };

  export class UpdateTaskTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateTaskTemplateError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }
}
