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
  createRelatedItemResponseSchema,
  type CreateRelatedItemResponse,
} from "../models/create-related-item-response.js";
import {
  domainsCasesRelatedItemsRelatedItemIdRequestSchema,
  type DomainsCasesRelatedItemsRelatedItemIdRequest,
} from "../models/domains-cases-related-items-related-item-id-request.js";
import {
  domainsCasesRelatedItemsRequestSchema,
  type DomainsCasesRelatedItemsRequest,
} from "../models/domains-cases-related-items-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  updateRelatedItemResponseSchema,
  type UpdateRelatedItemResponse,
} from "../models/update-related-item-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class RelatedItems {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Related Item
   *
   * @remarks
   * Creates a related item (comments, tasks, and contacts) and associates it with a case. There's a
   * quota for the number of fields allowed in a Custom type related item. See Connect Customer
   * Cases quotas. Use cases Following are examples of related items that you may want to associate
   * with a case: Related contacts, such as calls, chats, emails tasks Comments, for agent notes
   * SLAs, to capture target resolution goals Cases, to capture related Connect Customer Cases
   * Files, such as policy documentation or customer-provided attachments Custom related items,
   * which provide flexibility for you to define related items that such as bookings, orders,
   * products, notices, and more Important things to know If you are associating a contact to a case
   * by passing in Contact for a type, you must have DescribeContact permission on the ARN of the
   * contact that you provide in content.contact.contactArn. A Related Item is a resource that is
   * associated with a case. It may or may not have an external identifier linking it to an external
   * resource (for example, a contactArn). All Related Items have their own internal identifier, the
   * relatedItemArn. Examples of related items include comments and contacts. If you pr
   *
   * @returns Success
   *
   * @throws {@link RelatedItems.CreateRelatedItemError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRelatedItem(
    request: RelatedItems.CreateRelatedItemRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateRelatedItemResponse, RelatedItems.CreateRelatedItemError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi(
          "/domains/{domainId}/cases/{caseId}/related-items/",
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
          schema: s.optional(s.lazy(() => domainsCasesRelatedItemsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createRelatedItemResponseSchema },
        errorFactory: RelatedItems.CreateRelatedItemError,
      },
      options,
    );
  }

  /**
   * Delete Related Item
   *
   * @remarks
   * Deletes the related item resource under a case. This API cannot be used on a FILE type related
   * attachment. To delete this type of file, use the DeleteAttachedFile API If the case is the
   * secondary case of a merge that is running, the request fails with a ConflictException. For more
   * information, see StartMergeCases.
   *
   * @returns Success
   *
   * @throws {@link RelatedItems.DeleteRelatedItemError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRelatedItem(
    request: RelatedItems.DeleteRelatedItemRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, RelatedItems.DeleteRelatedItemError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi(
          "/domains/{domainId}/cases/{caseId}/related-items/{relatedItemId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainId", value: request.domainId, schema: s.string() },
          { name: "caseId", value: request.caseId, schema: s.string() },
          { name: "relatedItemId", value: request.relatedItemId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: RelatedItems.DeleteRelatedItemError,
      },
      options,
    );
  }

  /**
   * Update Related Item
   *
   * @remarks
   * Updates the content of a related item associated with a case. The following related item types
   * are supported: Comment - Update the text content of an existing comment Custom - Update the
   * fields of a custom related item. You can add, modify, and remove fields from a custom related
   * item. There's a quota for the number of fields allowed in a Custom type related item. See
   * Connect Customer Cases quotas. Important things to know When updating a Custom related item,
   * all existing and new fields, and their associated values should be included in the request.
   * Fields not included as part of this request will be removed. If you provide a value for
   * performedBy.userArn, you must also have DescribeUser permission on the ARN of the user that you
   * provide. System case fields cannot be used in a custom related item. If the case is the
   * secondary case of a merge that is running, the request fails with a ConflictException. For more
   * information, see StartMergeCases. Endpoints: See Connect Customer endpoints and quotas.
   *
   * @returns Success
   *
   * @throws {@link RelatedItems.UpdateRelatedItemError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateRelatedItem(
    request: RelatedItems.UpdateRelatedItemRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateRelatedItemResponse, RelatedItems.UpdateRelatedItemError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCaseRulesApi(
          "/domains/{domainId}/cases/{caseId}/related-items/{relatedItemId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "domainId", value: request.domainId, schema: s.string() },
          { name: "caseId", value: request.caseId, schema: s.string() },
          { name: "relatedItemId", value: request.relatedItemId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsCasesRelatedItemsRelatedItemIdRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateRelatedItemResponseSchema },
        errorFactory: RelatedItems.UpdateRelatedItemError,
      },
      options,
    );
  }
}

export namespace RelatedItems {
  export type CreateRelatedItemRequest = {
    /** The unique identifier of the Cases domain. */
    domainId: string;
    /** A unique identifier of the case. */
    caseId: string;
    body?: DomainsCasesRelatedItemsRequest;
  };

  export class CreateRelatedItemError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"casesConflictException", CasesConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesServiceQuotaExceededException", CasesServiceQuotaExceededException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRelatedItemError> = [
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

  export type DeleteRelatedItemRequest = {
    /** A unique identifier of the Cases domain. */
    domainId: string;
    /** A unique identifier of the case. */
    caseId: string;
    /** A unique identifier of a related item. */
    relatedItemId: string;
  };

  export class DeleteRelatedItemError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"casesConflictException", CasesConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRelatedItemError> = [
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

  export type UpdateRelatedItemRequest = {
    /** The unique identifier of the Cases domain. */
    domainId: string;
    /** A unique identifier of the case. */
    caseId: string;
    /** Unique identifier of a related item. */
    relatedItemId: string;
    body?: DomainsCasesRelatedItemsRelatedItemIdRequest;
  };

  export class UpdateRelatedItemError extends ApiError {
    declare readonly payload:
      | Declared<"casesAccessDeniedException", CasesAccessDeniedException>
      | Declared<"casesConflictException", CasesConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"casesResourceNotFoundException", CasesResourceNotFoundException>
      | Declared<"casesServiceQuotaExceededException", CasesServiceQuotaExceededException>
      | Declared<"casesThrottlingException", CasesThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRelatedItemError> = [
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
