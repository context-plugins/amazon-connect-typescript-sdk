import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createEvaluationFormResponseSchema,
  type CreateEvaluationFormResponse,
} from "../models/create-evaluation-form-response.js";
import {
  describeEvaluationFormResponseSchema,
  type DescribeEvaluationFormResponse,
} from "../models/describe-evaluation-form-response.js";
import {
  evaluationFormsRequestUpdateEvaluationFormSchema,
  type EvaluationFormsRequestUpdateEvaluationForm,
} from "../models/evaluation-forms-request-update-evaluation-form.js";
import {
  evaluationFormsRequestSchema,
  type EvaluationFormsRequest,
} from "../models/evaluation-forms-request.js";
import {
  internalServiceExceptionSchema,
  type InternalServiceException,
} from "../models/internal-service-exception.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import {
  listEvaluationFormsResponseSchema,
  type ListEvaluationFormsResponse,
} from "../models/list-evaluation-forms-response.js";
import {
  resourceConflictExceptionSchema,
  type ResourceConflictException,
} from "../models/resource-conflict-exception.js";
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
  updateEvaluationFormResponseSchema,
  type UpdateEvaluationFormResponse,
} from "../models/update-evaluation-form-response.js";
import type { Servers } from "../servers.js";

export class EvaluationForms {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Evaluation Form
   *
   * @remarks
   * Creates an evaluation form in the specified Connect Customer instance. The form can be used to
   * define questions related to agent performance, and create sections to organize such questions.
   * Question and section identifiers cannot be duplicated within the same evaluation form.
   *
   * @returns Success
   *
   * @throws {@link EvaluationForms.CreateEvaluationFormError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createEvaluationForm(
    request: EvaluationForms.CreateEvaluationFormRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateEvaluationFormResponse, EvaluationForms.CreateEvaluationFormError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/evaluation-forms/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => evaluationFormsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createEvaluationFormResponseSchema },
        errorFactory: EvaluationForms.CreateEvaluationFormError,
      },
      options,
    );
  }

  /**
   * Delete Evaluation Form
   *
   * @remarks
   * Deletes an evaluation form in the specified Connect Customer instance. If the version property
   * is provided, only the specified version of the evaluation form is deleted. If no version is
   * provided, then the full form (all versions) is deleted.
   *
   * @returns Success
   *
   * @throws {@link EvaluationForms.DeleteEvaluationFormError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteEvaluationForm(
    request: EvaluationForms.DeleteEvaluationFormRequest,
    options?: RequestOptions,
  ): ApiPromise<string, EvaluationForms.DeleteEvaluationFormError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/evaluation-forms/{InstanceId}/{EvaluationFormId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "EvaluationFormId", value: request.evaluationFormId, schema: s.string() },
        ],
        query: [{ name: "version", value: request.version, schema: s.optional(s.int()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: EvaluationForms.DeleteEvaluationFormError,
      },
      options,
    );
  }

  /**
   * Describe Evaluation Form
   *
   * @remarks
   * Describes an evaluation form in the specified Connect Customer instance. If the version
   * property is not provided, the latest version of the evaluation form is described.
   *
   * @returns Success
   *
   * @throws {@link EvaluationForms.DescribeEvaluationFormError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeEvaluationForm(
    request: EvaluationForms.DescribeEvaluationFormRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeEvaluationFormResponse, EvaluationForms.DescribeEvaluationFormError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/evaluation-forms/{InstanceId}/{EvaluationFormId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "EvaluationFormId", value: request.evaluationFormId, schema: s.string() },
        ],
        query: [{ name: "version", value: request.version, schema: s.optional(s.int()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeEvaluationFormResponseSchema },
        errorFactory: EvaluationForms.DescribeEvaluationFormError,
      },
      options,
    );
  }

  /**
   * List Evaluation Forms
   *
   * @remarks
   * Lists evaluation forms in the specified Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link EvaluationForms.ListEvaluationFormsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEvaluationForms(
    request: EvaluationForms.ListEvaluationFormsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListEvaluationFormsResponse, EvaluationForms.ListEvaluationFormsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/evaluation-forms/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listEvaluationFormsResponseSchema },
        errorFactory: EvaluationForms.ListEvaluationFormsError,
      },
      options,
    );
  }

  /**
   * Update Evaluation Form
   *
   * @remarks
   * Updates details about a specific evaluation form version in the specified Connect Customer
   * instance. Question and section identifiers cannot be duplicated within the same evaluation
   * form. This operation does not support partial updates. Instead it does a full update of
   * evaluation form content.
   *
   * @returns Success
   *
   * @throws {@link EvaluationForms.UpdateEvaluationFormError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateEvaluationForm(
    request: EvaluationForms.UpdateEvaluationFormRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateEvaluationFormResponse, EvaluationForms.UpdateEvaluationFormError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/evaluation-forms/{InstanceId}/{EvaluationFormId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "EvaluationFormId", value: request.evaluationFormId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => evaluationFormsRequestUpdateEvaluationFormSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateEvaluationFormResponseSchema },
        errorFactory: EvaluationForms.UpdateEvaluationFormError,
      },
      options,
    );
  }
}

export namespace EvaluationForms {
  export type CreateEvaluationFormRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: EvaluationFormsRequest;
  };

  export class CreateEvaluationFormError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateEvaluationFormError> = [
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
        kind: "resourceConflictException",
        decode: { kind: "json", schema: resourceConflictExceptionSchema },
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

  export type DeleteEvaluationFormRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The unique identifier for the evaluation form. */
    evaluationFormId: string;
    /** The unique identifier for the evaluation form. */
    version?: number;
  };

  export class DeleteEvaluationFormError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEvaluationFormError> = [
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
        kind: "resourceConflictException",
        decode: { kind: "json", schema: resourceConflictExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DescribeEvaluationFormRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** A unique identifier for the contact evaluation. */
    evaluationFormId: string;
    /** A version of the evaluation form. */
    version?: number;
  };

  export class DescribeEvaluationFormError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEvaluationFormError> = [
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

  export type ListEvaluationFormsRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
  };

  export class ListEvaluationFormsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEvaluationFormsError> = [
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

  export type UpdateEvaluationFormRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The unique identifier for the evaluation form. */
    evaluationFormId: string;
    body?: EvaluationFormsRequestUpdateEvaluationForm;
  };

  export class UpdateEvaluationFormError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEvaluationFormError> = [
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
        kind: "resourceConflictException",
        decode: { kind: "json", schema: resourceConflictExceptionSchema },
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
