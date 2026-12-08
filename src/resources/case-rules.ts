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
  casesServiceQuotaExceededExceptionSchema,
  type CasesServiceQuotaExceededException,
} from "../models/cases-service-quota-exceeded-exception.js";
import {
  casesThrottlingExceptionSchema,
  type CasesThrottlingException,
} from "../models/cases-throttling-exception.js";
import {
  createCaseRuleResponseSchema,
  type CreateCaseRuleResponse,
} from "../models/create-case-rule-response.js";
import {
  domainsCaseRulesRequestUpdateCaseRuleSchema,
  type DomainsCaseRulesRequestUpdateCaseRule,
} from "../models/domains-case-rules-request-update-case-rule.js";
import {
  domainsCaseRulesRequestSchema,
  type DomainsCaseRulesRequest,
} from "../models/domains-case-rules-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class CaseRules {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Case Rule
   *
   * @remarks
   * Creates a new case rule. In the Connect Customer admin website, case rules are known as case
   * field conditions. For more information about case field conditions, see Add case field
   * conditions to a case template.
   *
   * @returns Success
   *
   * @throws {@link CaseRules.CreateCaseRuleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCaseRule(
    request: CaseRules.CreateCaseRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateCaseRuleResponse, CaseRules.CreateCaseRuleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi("/domains/{domainId}/case-rules"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "domainId", value: request.domainId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsCaseRulesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createCaseRuleResponseSchema },
        errorFactory: CaseRules.CreateCaseRuleError,
      },
      options,
    );
  }

  /**
   * Delete Case Rule
   *
   * @remarks
   * Deletes a case rule. In the Connect Customer admin website, case rules are known as case field
   * conditions. For more information about case field conditions, see Add case field conditions to
   * a case template.
   *
   * @returns Success
   *
   * @throws {@link CaseRules.DeleteCaseRuleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCaseRule(
    request: CaseRules.DeleteCaseRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CaseRules.DeleteCaseRuleError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi(
          "/domains/{domainId}/case-rules/{caseRuleId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainId", value: request.domainId, schema: s.string() },
          { name: "caseRuleId", value: request.caseRuleId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CaseRules.DeleteCaseRuleError,
      },
      options,
    );
  }

  /**
   * Update Case Rule
   *
   * @remarks
   * Updates a case rule. In the Connect Customer admin website, case rules are known as case field
   * conditions. For more information about case field conditions, see Add case field conditions to
   * a case template.
   *
   * @returns Success
   *
   * @throws {@link CaseRules.UpdateCaseRuleError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCaseRule(
    request: CaseRules.UpdateCaseRuleRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CaseRules.UpdateCaseRuleError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi(
          "/domains/{domainId}/case-rules/{caseRuleId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainId", value: request.domainId, schema: s.string() },
          { name: "caseRuleId", value: request.caseRuleId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsCaseRulesRequestUpdateCaseRuleSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CaseRules.UpdateCaseRuleError,
      },
      options,
    );
  }
}

export namespace CaseRules {
  export type CreateCaseRuleRequest = {
    /** Unique identifier of a Cases domain. */
    domainId: string;
    body?: DomainsCaseRulesRequest;
  };

  export class CreateCaseRuleError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"casesConflictException", CasesConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesServiceQuotaExceededException", CasesServiceQuotaExceededException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCaseRuleError> = [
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

  export type DeleteCaseRuleRequest = {
    /** Unique identifier of a Cases domain. */
    domainId: string;
    /** Unique identifier of a case rule. */
    caseRuleId: string;
  };

  export class DeleteCaseRuleError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"casesConflictException", CasesConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCaseRuleError> = [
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
    ];
  }

  export type UpdateCaseRuleRequest = {
    /** Unique identifier of a Cases domain. */
    domainId: string;
    /** Unique identifier of a case rule. */
    caseRuleId: string;
    body?: DomainsCaseRulesRequestUpdateCaseRule;
  };

  export class UpdateCaseRuleError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"casesConflictException", CasesConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesServiceQuotaExceededException", CasesServiceQuotaExceededException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCaseRuleError> = [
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
