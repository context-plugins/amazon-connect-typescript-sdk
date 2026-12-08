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
  contactFlowNotPublishedExceptionSchema,
  type ContactFlowNotPublishedException,
} from "../models/contact-flow-not-published-exception.js";
import {
  contactFlowTypeListContactFlowsSchema,
  type ContactFlowTypeListContactFlows,
} from "../models/contact-flow-type-list-contact-flows.js";
import { contactFlowsRequestSchema, type ContactFlowsRequest } from "../models/contact-flows-request.js";
import {
  createContactFlowResponseSchema,
  type CreateContactFlowResponse,
} from "../models/create-contact-flow-response.js";
import {
  describeContactFlowResponseSchema,
  type DescribeContactFlowResponse,
} from "../models/describe-contact-flow-response.js";
import {
  duplicateResourceExceptionSchema,
  type DuplicateResourceException,
} from "../models/duplicate-resource-exception.js";
import {
  internalServiceExceptionSchema,
  type InternalServiceException,
} from "../models/internal-service-exception.js";
import {
  invalidContactFlowExceptionSchema,
  type InvalidContactFlowException,
} from "../models/invalid-contact-flow-exception.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import {
  listContactFlowsResponseSchema,
  type ListContactFlowsResponse,
} from "../models/list-contact-flows-response.js";
import {
  phoneNumberContactFlowRequestSchema,
  type PhoneNumberContactFlowRequest,
} from "../models/phone-number-contact-flow-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class ContactFlows {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Phone Number Contact Flow
   *
   * @remarks
   * Associates a flow with a phone number claimed to your Connect Customer instance. If the number
   * is claimed to a traffic distribution group, and you are calling this API using an instance in
   * the Amazon Web Services Region where the traffic distribution group was created, you can use
   * either a full phone number ARN or UUID value for the PhoneNumberId URI request parameter.
   * However, if the number is claimed to a traffic distribution group and you are calling this API
   * using an instance in the alternate Amazon Web Services Region associated with the traffic
   * distribution group, you must provide a full phone number ARN. If a UUID is provided in this
   * scenario, you will receive a ResourceNotFoundException.
   *
   * @returns Success
   *
   * @throws {@link ContactFlows.AssociatePhoneNumberContactFlowError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  associatePhoneNumberContactFlow(
    request: ContactFlows.AssociatePhoneNumberContactFlowRequest,
    options?: RequestOptions,
  ): ApiPromise<string, ContactFlows.AssociatePhoneNumberContactFlowError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/phone-number/{PhoneNumberId}/contact-flow"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PhoneNumberId", value: request.phoneNumberId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => phoneNumberContactFlowRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: ContactFlows.AssociatePhoneNumberContactFlowError,
      },
      options,
    );
  }

  /**
   * Create Contact Flow
   *
   * @remarks
   * Creates a flow for the specified Connect Customer instance. You can also create and update
   * flows using the Connect Customer Flow language.
   *
   * @returns Success
   *
   * @throws {@link ContactFlows.CreateContactFlowError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createContactFlow(
    request: ContactFlows.CreateContactFlowRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateContactFlowResponse, ContactFlows.CreateContactFlowError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/contact-flows/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactFlowsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createContactFlowResponseSchema },
        errorFactory: ContactFlows.CreateContactFlowError,
      },
      options,
    );
  }

  /**
   * Delete Contact Flow
   *
   * @remarks
   * Deletes a flow for the specified Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link ContactFlows.DeleteContactFlowError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteContactFlow(
    request: ContactFlows.DeleteContactFlowRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ContactFlows.DeleteContactFlowError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/contact-flows/{InstanceId}/{ContactFlowId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ContactFlowId", value: request.contactFlowId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ContactFlows.DeleteContactFlowError,
      },
      options,
    );
  }

  /**
   * Describe Contact Flow
   *
   * @remarks
   * Describes the specified flow. You can also create and update flows using the Connect Customer
   * Flow language. Use the $SAVED alias in the request to describe the SAVED content of a Flow. For
   * example, arn:aws:.../contact-flow/{id}:$SAVED. After a flow is published, $SAVED needs to be
   * supplied to view saved content that has not been published. Use
   * arn:aws:.../contact-flow/{id}:{version} to retrieve the content of a specific flow version. In
   * the response, Status indicates the flow status as either SAVED or PUBLISHED. The PUBLISHED
   * status will initiate validation on the content. SAVED does not initiate validation of the
   * content. SAVED | PUBLISHED
   *
   * @returns Success
   *
   * @throws {@link ContactFlows.DescribeContactFlowError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeContactFlow(
    request: ContactFlows.DescribeContactFlowRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeContactFlowResponse, ContactFlows.DescribeContactFlowError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contact-flows/{InstanceId}/{ContactFlowId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ContactFlowId", value: request.contactFlowId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeContactFlowResponseSchema },
        errorFactory: ContactFlows.DescribeContactFlowError,
      },
      options,
    );
  }

  /**
   * Disassociate Phone Number Contact Flow
   *
   * @remarks
   * Removes the flow association from a phone number claimed to your Connect Customer instance. If
   * the number is claimed to a traffic distribution group, and you are calling this API using an
   * instance in the Amazon Web Services Region where the traffic distribution group was created,
   * you can use either a full phone number ARN or UUID value for the PhoneNumberId URI request
   * parameter. However, if the number is claimed to a traffic distribution group and you are
   * calling this API using an instance in the alternate Amazon Web Services Region associated with
   * the traffic distribution group, you must provide a full phone number ARN. If a UUID is provided
   * in this scenario, you will receive a ResourceNotFoundException.
   *
   * @returns Success
   *
   * @throws {@link ContactFlows.DisassociatePhoneNumberContactFlowError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disassociatePhoneNumberContactFlow(
    request: ContactFlows.DisassociatePhoneNumberContactFlowRequest,
    options?: RequestOptions,
  ): ApiPromise<string, ContactFlows.DisassociatePhoneNumberContactFlowError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/phone-number/{PhoneNumberId}/contact-flow"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PhoneNumberId", value: request.phoneNumberId, schema: s.string() }],
        query: [{ name: "instanceId", value: request.instanceId, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: ContactFlows.DisassociatePhoneNumberContactFlowError,
      },
      options,
    );
  }

  /**
   * List Contact Flows
   *
   * @remarks
   * Provides information about the flows for the specified Connect Customer instance. You can also
   * create and update flows using the Connect Customer Flow language. For more information about
   * flows, see Flows in the Connect Customer Administrator Guide.
   *
   * @returns Success
   *
   * @throws {@link ContactFlows.ListContactFlowsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listContactFlows(
    request: ContactFlows.ListContactFlowsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListContactFlowsResponse, ContactFlows.ListContactFlowsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contact-flows-summary/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          {
            name: "contactFlowTypes",
            value: request.contactFlowTypes,
            schema: s.optional(s.array(s.lazy(() => contactFlowTypeListContactFlowsSchema))),
          },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listContactFlowsResponseSchema },
        errorFactory: ContactFlows.ListContactFlowsError,
      },
      options,
    );
  }
}

export namespace ContactFlows {
  export type AssociatePhoneNumberContactFlowRequest = {
    /** A unique identifier for the phone number. */
    phoneNumberId: string;
    body?: PhoneNumberContactFlowRequest;
  };

  export class AssociatePhoneNumberContactFlowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociatePhoneNumberContactFlowError> = [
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

  export type CreateContactFlowRequest = {
    /** The identifier of the Connect Customer instance. */
    instanceId: string;
    body?: ContactFlowsRequest;
  };

  export class CreateContactFlowError extends ApiError {
    declare readonly payload:
      | Declared<"duplicateResourceException", DuplicateResourceException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidContactFlowException", InvalidContactFlowException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateContactFlowError> = [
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
        kind: "invalidContactFlowException",
        decode: { kind: "json", schema: invalidContactFlowExceptionSchema },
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

  export type DeleteContactFlowRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the flow. */
    contactFlowId: string;
  };

  export class DeleteContactFlowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteContactFlowError> = [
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

  export type DescribeContactFlowRequest = {
    /** The identifier of the Connect Customer instance. */
    instanceId: string;
    /** The identifier of the flow. */
    contactFlowId: string;
  };

  export class DescribeContactFlowError extends ApiError {
    declare readonly payload:
      | Declared<"contactFlowNotPublishedException", ContactFlowNotPublishedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeContactFlowError> = [
      {
        on: 404,
        kind: "contactFlowNotPublishedException",
        decode: { kind: "json", schema: contactFlowNotPublishedExceptionSchema },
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DisassociatePhoneNumberContactFlowRequest = {
    /** A unique identifier for the phone number. */
    phoneNumberId: string;
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
  };

  export class DisassociatePhoneNumberContactFlowError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociatePhoneNumberContactFlowError> = [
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

  export type ListContactFlowsRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The type of flow. */
    contactFlowTypes?: ContactFlowTypeListContactFlows[];
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. The default MaxResult size is 100. */
    maxResults?: number;
  };

  export class ListContactFlowsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListContactFlowsError> = [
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
