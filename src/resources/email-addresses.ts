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
  createEmailAddressResponseSchema,
  type CreateEmailAddressResponse,
} from "../models/create-email-address-response.js";
import {
  describeEmailAddressResponseSchema,
  type DescribeEmailAddressResponse,
} from "../models/describe-email-address-response.js";
import {
  duplicateResourceExceptionSchema,
  type DuplicateResourceException,
} from "../models/duplicate-resource-exception.js";
import {
  emailAddressesRequestUpdateEmailAddressMetadataSchema,
  type EmailAddressesRequestUpdateEmailAddressMetadata,
} from "../models/email-addresses-request-update-email-address-metadata.js";
import {
  emailAddressesRequestSchema,
  type EmailAddressesRequest,
} from "../models/email-addresses-request.js";
import { idempotencyExceptionSchema, type IdempotencyException } from "../models/idempotency-exception.js";
import {
  internalServiceExceptionSchema,
  type InternalServiceException,
} from "../models/internal-service-exception.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import {
  listQueueEmailAddressesResponseSchema,
  type ListQueueEmailAddressesResponse,
} from "../models/list-queue-email-addresses-response.js";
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
  updateEmailAddressMetadataResponseSchema,
  type UpdateEmailAddressMetadataResponse,
} from "../models/update-email-address-metadata-response.js";
import type { Servers } from "../servers.js";

export class EmailAddresses {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Email Address
   *
   * @remarks
   * Create new email address in the specified Connect Customer instance. For more information about
   * email addresses, see Create email addresses in the Connect Customer Administrator Guide.
   *
   * @returns Success
   *
   * @throws {@link EmailAddresses.CreateEmailAddressError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createEmailAddress(
    request: EmailAddresses.CreateEmailAddressRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateEmailAddressResponse, EmailAddresses.CreateEmailAddressError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/email-addresses/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => emailAddressesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createEmailAddressResponseSchema },
        errorFactory: EmailAddresses.CreateEmailAddressError,
      },
      options,
    );
  }

  /**
   * Delete Email Address
   *
   * @remarks
   * Deletes email address from the specified Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link EmailAddresses.DeleteEmailAddressError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteEmailAddress(
    request: EmailAddresses.DeleteEmailAddressRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, EmailAddresses.DeleteEmailAddressError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/email-addresses/{InstanceId}/{EmailAddressId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "EmailAddressId", value: request.emailAddressId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: EmailAddresses.DeleteEmailAddressError,
      },
      options,
    );
  }

  /**
   * Describe Email Address
   *
   * @remarks
   * Describe email address form the specified Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link EmailAddresses.DescribeEmailAddressError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeEmailAddress(
    request: EmailAddresses.DescribeEmailAddressRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeEmailAddressResponse, EmailAddresses.DescribeEmailAddressError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/email-addresses/{InstanceId}/{EmailAddressId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "EmailAddressId", value: request.emailAddressId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeEmailAddressResponseSchema },
        errorFactory: EmailAddresses.DescribeEmailAddressError,
      },
      options,
    );
  }

  /**
   * List Queue Email Addresses
   *
   * @remarks
   * Lists all email addresses that are currently associated with a specific queue, providing
   * details about which "From" email addresses agents can select when handling email contacts. This
   * helps administrators manage agent email address options and understand the available choices
   * for different brands and business units. Important things to know The response includes
   * metadata about each email address available for agent selection, including whether it's
   * configured as the default outbound email. Agents can select from these email addresses when
   * replying to inbound contacts or initiating outbound contacts in this queue. The list includes
   * both explicitly associated email addresses and any default outbound email address configured
   * for the queue. Results are paginated to handle queues with many associated email addresses (up
   * to 50 per queue).
   *
   * @returns Success
   *
   * @throws {@link EmailAddresses.ListQueueEmailAddressesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listQueueEmailAddresses(
    request: EmailAddresses.ListQueueEmailAddressesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListQueueEmailAddressesResponse, EmailAddresses.ListQueueEmailAddressesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/queues/{InstanceId}/{QueueId}/email-addresses"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "QueueId", value: request.queueId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listQueueEmailAddressesResponseSchema },
        errorFactory: EmailAddresses.ListQueueEmailAddressesError,
      },
      options,
    );
  }

  /**
   * Update Email Address Metadata
   *
   * @remarks
   * Updates an email address metadata. For more information about email addresses, see Create email
   * addresses in the Connect Customer Administrator Guide.
   *
   * @returns Success
   *
   * @throws {@link EmailAddresses.UpdateEmailAddressMetadataError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateEmailAddressMetadata(
    request: EmailAddresses.UpdateEmailAddressMetadataRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateEmailAddressMetadataResponse, EmailAddresses.UpdateEmailAddressMetadataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/email-addresses/{InstanceId}/{EmailAddressId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "EmailAddressId", value: request.emailAddressId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => emailAddressesRequestUpdateEmailAddressMetadataSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateEmailAddressMetadataResponseSchema },
        errorFactory: EmailAddresses.UpdateEmailAddressMetadataError,
      },
      options,
    );
  }
}

export namespace EmailAddresses {
  export type CreateEmailAddressRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: EmailAddressesRequest;
  };

  export class CreateEmailAddressError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"duplicateResourceException", DuplicateResourceException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateEmailAddressError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeleteEmailAddressRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the email address. */
    emailAddressId: string;
  };

  export class DeleteEmailAddressError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEmailAddressError> = [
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

  export type DescribeEmailAddressRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the email address. */
    emailAddressId: string;
  };

  export class DescribeEmailAddressError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEmailAddressError> = [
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

  export type ListQueueEmailAddressesRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier for the queue. */
    queueId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListQueueEmailAddressesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListQueueEmailAddressesError> = [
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

  export type UpdateEmailAddressMetadataRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the email address. */
    emailAddressId: string;
    body?: EmailAddressesRequestUpdateEmailAddressMetadata;
  };

  export class UpdateEmailAddressMetadataError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"idempotencyException", IdempotencyException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEmailAddressMetadataError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "idempotencyException", decode: { kind: "json", schema: idempotencyExceptionSchema } },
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
}
