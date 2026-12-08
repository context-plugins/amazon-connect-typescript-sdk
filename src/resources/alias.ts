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
  conditionalOperationFailedExceptionSchema,
  type ConditionalOperationFailedException,
} from "../models/conditional-operation-failed-exception.js";
import {
  contactFlowModulesAliasAliasIdRequestSchema,
  type ContactFlowModulesAliasAliasIdRequest,
} from "../models/contact-flow-modules-alias-alias-id-request.js";
import {
  contactFlowModulesAliasRequestSchema,
  type ContactFlowModulesAliasRequest,
} from "../models/contact-flow-modules-alias-request.js";
import {
  contactFlowsAliasAliasIdRequestSchema,
  type ContactFlowsAliasAliasIdRequest,
} from "../models/contact-flows-alias-alias-id-request.js";
import {
  contactFlowsAliasRequestSchema,
  type ContactFlowsAliasRequest,
} from "../models/contact-flows-alias-request.js";
import {
  createContactFlowAliasResponseSchema,
  type CreateContactFlowAliasResponse,
} from "../models/create-contact-flow-alias-response.js";
import {
  createContactFlowModuleAliasResponseSchema,
  type CreateContactFlowModuleAliasResponse,
} from "../models/create-contact-flow-module-alias-response.js";
import {
  describeContactFlowAliasResponseSchema,
  type DescribeContactFlowAliasResponse,
} from "../models/describe-contact-flow-alias-response.js";
import {
  describeContactFlowModuleAliasResponseSchema,
  type DescribeContactFlowModuleAliasResponse,
} from "../models/describe-contact-flow-module-alias-response.js";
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
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class Alias {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Contact Flow Alias
   *
   * @remarks
   * Creates a named alias that points to a specific version of a flow.
   *
   * @returns Success
   *
   * @throws {@link Alias.CreateContactFlowAliasError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createContactFlowAlias(
    request: Alias.CreateContactFlowAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateContactFlowAliasResponse, Alias.CreateContactFlowAliasError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/contact-flows/{InstanceId}/{ContactFlowId}/alias"),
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
          schema: s.optional(s.lazy(() => contactFlowsAliasRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createContactFlowAliasResponseSchema },
        errorFactory: Alias.CreateContactFlowAliasError,
      },
      options,
    );
  }

  /**
   * Create Contact Flow Module Alias
   *
   * @remarks
   * Creates a named alias that points to a specific version of a contact flow module.
   *
   * @returns Success
   *
   * @throws {@link Alias.CreateContactFlowModuleAliasError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createContactFlowModuleAlias(
    request: Alias.CreateContactFlowModuleAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateContactFlowModuleAliasResponse, Alias.CreateContactFlowModuleAliasError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/contact-flow-modules/{InstanceId}/{ContactFlowModuleId}/alias"),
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
          schema: s.optional(s.lazy(() => contactFlowModulesAliasRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createContactFlowModuleAliasResponseSchema },
        errorFactory: Alias.CreateContactFlowModuleAliasError,
      },
      options,
    );
  }

  /**
   * Delete Contact Flow Alias
   *
   * @remarks
   * Deletes an alias from a flow without deleting the version that the alias points to.
   *
   * @returns Success
   *
   * @throws {@link Alias.DeleteContactFlowAliasError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteContactFlowAlias(
    request: Alias.DeleteContactFlowAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Alias.DeleteContactFlowAliasError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/contact-flows/{InstanceId}/{ContactFlowId}/alias/{AliasId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ContactFlowId", value: request.contactFlowId, schema: s.string() },
          { name: "AliasId", value: request.aliasId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Alias.DeleteContactFlowAliasError,
      },
      options,
    );
  }

  /**
   * Delete Contact Flow Module Alias
   *
   * @remarks
   * Removes an alias reference, breaking the named connection to the underlying module version
   * without affecting the version itself.
   *
   * @returns Success
   *
   * @throws {@link Alias.DeleteContactFlowModuleAliasError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteContactFlowModuleAlias(
    request: Alias.DeleteContactFlowModuleAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Alias.DeleteContactFlowModuleAliasError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/contact-flow-modules/{InstanceId}/{ContactFlowModuleId}/alias/{AliasId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ContactFlowModuleId", value: request.contactFlowModuleId, schema: s.string() },
          { name: "AliasId", value: request.aliasId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Alias.DeleteContactFlowModuleAliasError,
      },
      options,
    );
  }

  /**
   * Describe Contact Flow Alias
   *
   * @remarks
   * Returns information about a specific flow alias, including the version that it points to.
   *
   * @returns Success
   *
   * @throws {@link Alias.DescribeContactFlowAliasError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeContactFlowAlias(
    request: Alias.DescribeContactFlowAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeContactFlowAliasResponse, Alias.DescribeContactFlowAliasError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/contact-flows/{InstanceId}/{ContactFlowId}/alias/{AliasId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ContactFlowId", value: request.contactFlowId, schema: s.string() },
          { name: "AliasId", value: request.aliasId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeContactFlowAliasResponseSchema },
        errorFactory: Alias.DescribeContactFlowAliasError,
      },
      options,
    );
  }

  /**
   * Describe Contact Flow Module Alias
   *
   * @remarks
   * Retrieves detailed information about a specific alias, including which version it currently
   * points to and its metadata.
   *
   * @returns Success
   *
   * @throws {@link Alias.DescribeContactFlowModuleAliasError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeContactFlowModuleAlias(
    request: Alias.DescribeContactFlowModuleAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeContactFlowModuleAliasResponse, Alias.DescribeContactFlowModuleAliasError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/contact-flow-modules/{InstanceId}/{ContactFlowModuleId}/alias/{AliasId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ContactFlowModuleId", value: request.contactFlowModuleId, schema: s.string() },
          { name: "AliasId", value: request.aliasId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeContactFlowModuleAliasResponseSchema },
        errorFactory: Alias.DescribeContactFlowModuleAliasError,
      },
      options,
    );
  }

  /**
   * Update Contact Flow Alias
   *
   * @remarks
   * Updates the name, description, or flow version associated with an alias.
   *
   * @returns Success
   *
   * @throws {@link Alias.UpdateContactFlowAliasError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateContactFlowAlias(
    request: Alias.UpdateContactFlowAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Alias.UpdateContactFlowAliasError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/contact-flows/{InstanceId}/{ContactFlowId}/alias/{AliasId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ContactFlowId", value: request.contactFlowId, schema: s.string() },
          { name: "AliasId", value: request.aliasId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactFlowsAliasAliasIdRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Alias.UpdateContactFlowAliasError,
      },
      options,
    );
  }

  /**
   * Update Contact Flow Module Alias
   *
   * @remarks
   * Updates a specific Aliases metadata, including the version it’s tied to, it’s name, and
   * description.
   *
   * @returns Success
   *
   * @throws {@link Alias.UpdateContactFlowModuleAliasError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateContactFlowModuleAlias(
    request: Alias.UpdateContactFlowModuleAliasRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Alias.UpdateContactFlowModuleAliasError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/contact-flow-modules/{InstanceId}/{ContactFlowModuleId}/alias/{AliasId}",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "ContactFlowModuleId", value: request.contactFlowModuleId, schema: s.string() },
          { name: "AliasId", value: request.aliasId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => contactFlowModulesAliasAliasIdRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Alias.UpdateContactFlowModuleAliasError,
      },
      options,
    );
  }
}

export namespace Alias {
  export type CreateContactFlowAliasRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the flow. */
    contactFlowId: string;
    body?: ContactFlowsAliasRequest;
  };

  export class CreateContactFlowAliasError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"duplicateResourceException", DuplicateResourceException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateContactFlowAliasError> = [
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

  export type CreateContactFlowModuleAliasRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the flow module. */
    contactFlowModuleId: string;
    body?: ContactFlowModulesAliasRequest;
  };

  export class CreateContactFlowModuleAliasError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"duplicateResourceException", DuplicateResourceException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateContactFlowModuleAliasError> = [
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

  export type DeleteContactFlowAliasRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the flow. */
    contactFlowId: string;
    /** The identifier of the alias. */
    aliasId: string;
  };

  export class DeleteContactFlowAliasError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteContactFlowAliasError> = [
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

  export type DeleteContactFlowModuleAliasRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the flow module. */
    contactFlowModuleId: string;
    /** The identifier of the alias. */
    aliasId: string;
  };

  export class DeleteContactFlowModuleAliasError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteContactFlowModuleAliasError> = [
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

  export type DescribeContactFlowAliasRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the flow. */
    contactFlowId: string;
    /** The identifier of the alias. */
    aliasId: string;
  };

  export class DescribeContactFlowAliasError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeContactFlowAliasError> = [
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

  export type DescribeContactFlowModuleAliasRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the flow module. */
    contactFlowModuleId: string;
    /** The identifier of the alias. */
    aliasId: string;
  };

  export class DescribeContactFlowModuleAliasError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeContactFlowModuleAliasError> = [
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

  export type UpdateContactFlowAliasRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the flow. */
    contactFlowId: string;
    /** The identifier of the alias. */
    aliasId: string;
    body?: ContactFlowsAliasAliasIdRequest;
  };

  export class UpdateContactFlowAliasError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conditionalOperationFailedException", ConditionalOperationFailedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateContactFlowAliasError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "conditionalOperationFailedException",
        decode: { kind: "json", schema: conditionalOperationFailedExceptionSchema },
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

  export type UpdateContactFlowModuleAliasRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the flow module. */
    contactFlowModuleId: string;
    /** The identifier of the alias. */
    aliasId: string;
    body?: ContactFlowModulesAliasAliasIdRequest;
  };

  export class UpdateContactFlowModuleAliasError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conditionalOperationFailedException", ConditionalOperationFailedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateContactFlowModuleAliasError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "conditionalOperationFailedException",
        decode: { kind: "json", schema: conditionalOperationFailedExceptionSchema },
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
}
