import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  contactEvaluationsRequestStartContactEvaluationSchema,
  type ContactEvaluationsRequestStartContactEvaluation,
} from "../models/contact-evaluations-request-start-contact-evaluation.js";
import {
  contactEvaluationsRequestSchema,
  type ContactEvaluationsRequest,
} from "../models/contact-evaluations-request.js";
import {
  describeContactEvaluationResponseSchema,
  type DescribeContactEvaluationResponse,
} from "../models/describe-contact-evaluation-response.js";
import {
  internalServiceExceptionSchema,
  type InternalServiceException,
} from "../models/internal-service-exception.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import {
  listContactEvaluationsResponseSchema,
  type ListContactEvaluationsResponse,
} from "../models/list-contact-evaluations-response.js";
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
import {
  startContactEvaluationResponseSchema,
  type StartContactEvaluationResponse,
} from "../models/start-contact-evaluation-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateContactEvaluationResponseSchema,
  type UpdateContactEvaluationResponse,
} from "../models/update-contact-evaluation-response.js";
import type { Servers } from "../servers.js";

export class ContactEvaluations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Contact Evaluation
   *
   * @remarks
   * Deletes a contact evaluation in the specified Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link ContactEvaluations.DeleteContactEvaluationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteContactEvaluation(
    request: ContactEvaluations.DeleteContactEvaluationRequest,
    options?: RequestOptions,
  ): ApiPromise<string, ContactEvaluations.DeleteContactEvaluationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/contact-evaluations/{InstanceId}/{EvaluationId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "EvaluationId", value: request.evaluationId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: ContactEvaluations.DeleteContactEvaluationError,
      },
      options,
    );
  }

  /**
   * Describe Contact Evaluation
   *
   * @remarks
   * Describes a contact evaluation in the specified Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link ContactEvaluations.DescribeContactEvaluationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeContactEvaluation(
    request: ContactEvaluations.DescribeContactEvaluationRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeContactEvaluationResponse, ContactEvaluations.DescribeContactEvaluationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contact-evaluations/{InstanceId}/{EvaluationId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "EvaluationId", value: request.evaluationId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeContactEvaluationResponseSchema },
        errorFactory: ContactEvaluations.DescribeContactEvaluationError,
      },
      options,
    );
  }

  /**
   * List Contact Evaluations
   *
   * @remarks
   * Lists contact evaluations in the specified Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link ContactEvaluations.ListContactEvaluationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listContactEvaluations(
    request: ContactEvaluations.ListContactEvaluationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListContactEvaluationsResponse, ContactEvaluations.ListContactEvaluationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contact-evaluations/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "contactId", value: request.contactId, schema: s.string() },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listContactEvaluationsResponseSchema },
        errorFactory: ContactEvaluations.ListContactEvaluationsError,
      },
      options,
    );
  }

  /**
   * Start Contact Evaluation
   *
   * @remarks
   * Starts an empty evaluation in the specified Connect Customer instance, using the given
   * evaluation form for the particular contact. The evaluation form version used for the contact
   * evaluation corresponds to the currently activated version. If no version is activated for the
   * evaluation form, the contact evaluation cannot be started.
   *
   * @returns Success
   *
   * @throws {@link ContactEvaluations.StartContactEvaluationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startContactEvaluation(
    request: ContactEvaluations.StartContactEvaluationRequest,
    options?: RequestOptions,
  ): ApiPromise<StartContactEvaluationResponse, ContactEvaluations.StartContactEvaluationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/contact-evaluations/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactEvaluationsRequestStartContactEvaluationSchema)),
        },
      },
      {
        success: { kind: "json", schema: startContactEvaluationResponseSchema },
        errorFactory: ContactEvaluations.StartContactEvaluationError,
      },
      options,
    );
  }

  /**
   * Update Contact Evaluation
   *
   * @remarks
   * Updates details about a contact evaluation in the specified Connect Customer instance. A
   * contact evaluation must be in draft state. Answers included in the request are merged with
   * existing answers for the given evaluation. An answer or note can be deleted by passing an empty
   * object ({}) to the question identifier.
   *
   * @returns Success
   *
   * @throws {@link ContactEvaluations.UpdateContactEvaluationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateContactEvaluation(
    request: ContactEvaluations.UpdateContactEvaluationRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateContactEvaluationResponse, ContactEvaluations.UpdateContactEvaluationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contact-evaluations/{InstanceId}/{EvaluationId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "EvaluationId", value: request.evaluationId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactEvaluationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateContactEvaluationResponseSchema },
        errorFactory: ContactEvaluations.UpdateContactEvaluationError,
      },
      options,
    );
  }
}

export namespace ContactEvaluations {
  export type DeleteContactEvaluationRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** A unique identifier for the contact evaluation. */
    evaluationId: string;
  };

  export class DeleteContactEvaluationError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteContactEvaluationError> = [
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

  export type DescribeContactEvaluationRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** A unique identifier for the contact evaluation. */
    evaluationId: string;
  };

  export class DescribeContactEvaluationError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeContactEvaluationError> = [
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

  export type ListContactEvaluationsRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the contact in this instance of Connect Customer. */
    contactId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results. This is not expected to be set because the
     * value returned in the previous response is always null.
     */
    nextToken?: string;
  };

  export class ListContactEvaluationsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListContactEvaluationsError> = [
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

  export type StartContactEvaluationRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: ContactEvaluationsRequestStartContactEvaluation;
  };

  export class StartContactEvaluationError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartContactEvaluationError> = [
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

  export type UpdateContactEvaluationRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** A unique identifier for the contact evaluation. */
    evaluationId: string;
    body?: ContactEvaluationsRequest;
  };

  export class UpdateContactEvaluationError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateContactEvaluationError> = [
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
}
