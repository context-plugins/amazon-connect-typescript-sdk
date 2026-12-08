import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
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
  casesThrottlingExceptionSchema,
  type CasesThrottlingException,
} from "../models/cases-throttling-exception.js";
import { createCaseResponseSchema, type CreateCaseResponse } from "../models/create-case-response.js";
import {
  domainsCasesRequestGetCaseSchema,
  type DomainsCasesRequestGetCase,
} from "../models/domains-cases-request-get-case.js";
import {
  domainsCasesRequestUpdateCaseSchema,
  type DomainsCasesRequestUpdateCase,
} from "../models/domains-cases-request-update-case.js";
import { domainsCasesRequestSchema, type DomainsCasesRequest } from "../models/domains-cases-request.js";
import { getCaseResponseSchema, type GetCaseResponse } from "../models/get-case-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Cases {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Case
   *
   * @remarks
   * If you provide a value for PerformedBy.UserArn, you must also have the connect:DescribeUser
   * permission on the user ARN that you provide. Creates a case in the specified Cases domain. Case
   * system and custom fields are taken as an array id/value pairs with a declared data types. When
   * creating a case from a template that has tag propagation configurations, the specified tags are
   * automatically applied to the case. The following field is always required when creating a case:
   * title The following field may be required depending on the template configuration: customer_id
   * - Required only if the template's requiredFields list includes customer_id. When required,
   * provide the full customer profile ARN in this format:
   * arn:aws:profile:your_AWS_Region:your_AWS_account_ID:domains/your_profiles_domain_name/profiles/profile_ID.
   * When not required, the field is optional and can be omitted, added, changed, or removed after
   * case creation.
   *
   * @returns Success
   *
   * @throws {@link Cases.CreateCaseError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCase(
    request: Cases.CreateCaseRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateCaseResponse, Cases.CreateCaseError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi("/domains/{domainId}/cases"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainId", value: request.domainId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsCasesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createCaseResponseSchema },
        errorFactory: Cases.CreateCaseError,
      },
      options,
    );
  }

  /**
   * Delete Case
   *
   * @remarks
   * The DeleteCase API permanently deletes a case and all its associated resources from the cases
   * data store. After a successful deletion, you cannot: Retrieve related items Access audit
   * history Perform any operations that require the CaseID You can't delete a case while it's part
   * of a merge that is running, as either the primary or the secondary case. The request fails with
   * a ConflictException. For more information, see StartMergeCases. This action is irreversible.
   * After you delete a case, you cannot recover its data.
   *
   * @returns Success
   *
   * @throws {@link Cases.DeleteCaseError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCase(
    request: Cases.DeleteCaseRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Cases.DeleteCaseError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi(
          "/domains/{domainId}/cases/{caseId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainId", value: request.domainId, schema: s.string() },
          { name: "caseId", value: request.caseId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Cases.DeleteCaseError,
      },
      options,
    );
  }

  /**
   * Get Case
   *
   * @remarks
   * Returns information about a specific case if it exists.
   *
   * @returns Success
   *
   * @throws {@link Cases.GetCaseError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCase(
    request: Cases.GetCaseRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCaseResponse, Cases.GetCaseError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi(
          "/domains/{domainId}/cases/{caseId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "caseId", value: request.caseId, schema: s.string() },
          { name: "domainId", value: request.domainId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsCasesRequestGetCaseSchema)),
        },
      },
      {
        success: { kind: "json", schema: getCaseResponseSchema },
        errorFactory: Cases.GetCaseError,
      },
      options,
    );
  }

  /**
   * Update Case
   *
   * @remarks
   * If you provide a value for PerformedBy.UserArn, you must also have the connect:DescribeUser
   * permission on the user ARN that you provide. Updates the values of fields on a case. Fields to
   * be updated are received as an array of id/value pairs identical to the CreateCase input. If the
   * case is the secondary case of a merge that is running, the request fails with a
   * ConflictException. For more information, see StartMergeCases. If the action is successful, the
   * service sends back an HTTP 200 response with an empty HTTP body.
   *
   * @returns Success
   *
   * @throws {@link Cases.UpdateCaseError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCase(
    request: Cases.UpdateCaseRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Cases.UpdateCaseError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi(
          "/domains/{domainId}/cases/{caseId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainId", value: request.domainId, schema: s.string() },
          { name: "caseId", value: request.caseId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsCasesRequestUpdateCaseSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Cases.UpdateCaseError,
      },
      options,
    );
  }
}

export namespace Cases {
  export type CreateCaseRequest = {
    /** The unique identifier of the Cases domain. */
    domainId: string;
    body?: DomainsCasesRequest;
  };

  export class CreateCaseError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"casesConflictException", CasesConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCaseError> = [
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

  export type DeleteCaseRequest = {
    /** A unique identifier of the Cases domain. */
    domainId: string;
    /** A unique identifier of the case. */
    caseId: string;
  };

  export class DeleteCaseError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"casesConflictException", CasesConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCaseError> = [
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

  export type GetCaseRequest = {
    /** A unique identifier of the case. */
    caseId: string;
    /** The unique identifier of the Cases domain. */
    domainId: string;
    body?: DomainsCasesRequestGetCase;
  };

  export class GetCaseError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCaseError> = [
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

  export type UpdateCaseRequest = {
    /** The unique identifier of the Cases domain. */
    domainId: string;
    /** A unique identifier of the case. */
    caseId: string;
    body?: DomainsCasesRequestUpdateCase;
  };

  export class UpdateCaseError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"casesConflictException", CasesConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCaseError> = [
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
}
