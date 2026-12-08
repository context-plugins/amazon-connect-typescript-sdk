import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  describePredefinedAttributeResponseSchema,
  type DescribePredefinedAttributeResponse,
} from "../models/describe-predefined-attribute-response.js";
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
  listPredefinedAttributesResponseSchema,
  type ListPredefinedAttributesResponse,
} from "../models/list-predefined-attributes-response.js";
import {
  predefinedAttributesRequestUpdatePredefinedAttributeSchema,
  type PredefinedAttributesRequestUpdatePredefinedAttribute,
} from "../models/predefined-attributes-request-update-predefined-attribute.js";
import {
  predefinedAttributesRequestSchema,
  type PredefinedAttributesRequest,
} from "../models/predefined-attributes-request.js";
import {
  resourceInUseExceptionSchema,
  type ResourceInUseException,
} from "../models/resource-in-use-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class PredefinedAttributes {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Predefined Attribute
   *
   * @remarks
   * Creates a new predefined attribute for the specified Connect Customer instance. A predefined
   * attribute is made up of a name and a value. For the predefined attributes per instance quota,
   * see Connect Customer quotas. Use cases Following are common uses cases for this API: Create an
   * attribute for routing proficiency (for example, agent certification) that has predefined values
   * (for example, a list of possible certifications). For more information, see Create predefined
   * attributes for routing contacts to agents. Create an attribute for business unit name that has
   * a list of predefined business unit names used in your organization. This is a use case where
   * information for a contact varies between transfers or conferences. For more information, see
   * Use contact segment attributes. Endpoints: See Connect Customer endpoints and quotas.
   *
   * @returns Success
   *
   * @throws {@link PredefinedAttributes.CreatePredefinedAttributeError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPredefinedAttribute(
    request: PredefinedAttributes.CreatePredefinedAttributeRequest,
    options?: RequestOptions,
  ): ApiPromise<string, PredefinedAttributes.CreatePredefinedAttributeError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/predefined-attributes/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => predefinedAttributesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: PredefinedAttributes.CreatePredefinedAttributeError,
      },
      options,
    );
  }

  /**
   * Delete Predefined Attribute
   *
   * @remarks
   * Deletes a predefined attribute from the specified Connect Customer instance.
   *
   * @returns Success
   *
   * @throws {@link PredefinedAttributes.DeletePredefinedAttributeError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePredefinedAttribute(
    request: PredefinedAttributes.DeletePredefinedAttributeRequest,
    options?: RequestOptions,
  ): ApiPromise<string, PredefinedAttributes.DeletePredefinedAttributeError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/predefined-attributes/{InstanceId}/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "Name", value: request.name, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: PredefinedAttributes.DeletePredefinedAttributeError,
      },
      options,
    );
  }

  /**
   * Describe Predefined Attribute
   *
   * @remarks
   * Describes a predefined attribute for the specified Connect Customer instance. A predefined
   * attribute is made up of a name and a value. You can use predefined attributes for: Routing
   * proficiency (for example, agent certification) that has predefined values (for example, a list
   * of possible certifications). For more information, see Create predefined attributes for routing
   * contacts to agents. Contact information that varies between transfers or conferences, such as
   * the name of the business unit handling the contact. For more information, see Use contact
   * segment attributes. For the predefined attributes per instance quota, see Connect Customer
   * quotas. Endpoints: See Connect Customer endpoints and quotas.
   *
   * @returns Success
   *
   * @throws {@link PredefinedAttributes.DescribePredefinedAttributeError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describePredefinedAttribute(
    request: PredefinedAttributes.DescribePredefinedAttributeRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribePredefinedAttributeResponse, PredefinedAttributes.DescribePredefinedAttributeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/predefined-attributes/{InstanceId}/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "Name", value: request.name, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describePredefinedAttributeResponseSchema },
        errorFactory: PredefinedAttributes.DescribePredefinedAttributeError,
      },
      options,
    );
  }

  /**
   * List Predefined Attributes
   *
   * @remarks
   * Lists predefined attributes for the specified Connect Customer instance. A predefined attribute
   * is made up of a name and a value. You can use predefined attributes for: Routing proficiency
   * (for example, agent certification) that has predefined values (for example, a list of possible
   * certifications). For more information, see Create predefined attributes for routing contacts to
   * agents. Contact information that varies between transfers or conferences, such as the name of
   * the business unit handling the contact. For more information, see Use contact segment
   * attributes. For the predefined attributes per instance quota, see Connect Customer quotas.
   * Endpoints: See Connect Customer endpoints and quotas.
   *
   * @returns Success
   *
   * @throws {@link PredefinedAttributes.ListPredefinedAttributesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPredefinedAttributes(
    request: PredefinedAttributes.ListPredefinedAttributesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPredefinedAttributesResponse, PredefinedAttributes.ListPredefinedAttributesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/predefined-attributes/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPredefinedAttributesResponseSchema },
        errorFactory: PredefinedAttributes.ListPredefinedAttributesError,
      },
      options,
    );
  }

  /**
   * Update Predefined Attribute
   *
   * @remarks
   * Updates a predefined attribute for the specified Connect Customer instance. A predefined
   * attribute is made up of a name and a value. For the predefined attributes per instance quota,
   * see Connect Customer quotas. Use cases Following are common uses cases for this API: Update
   * routing proficiency (for example, agent certification) that has predefined values (for example,
   * a list of possible certifications). For more information, see Create predefined attributes for
   * routing contacts to agents. Update an attribute for business unit name that has a list of
   * predefined business unit names used in your organization. This is a use case where information
   * for a contact varies between transfers or conferences. For more information, see Use contact
   * segment attributes. Endpoints: See Connect Customer endpoints and quotas.
   *
   * @returns Success
   *
   * @throws {@link PredefinedAttributes.UpdatePredefinedAttributeError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updatePredefinedAttribute(
    request: PredefinedAttributes.UpdatePredefinedAttributeRequest,
    options?: RequestOptions,
  ): ApiPromise<string, PredefinedAttributes.UpdatePredefinedAttributeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/predefined-attributes/{InstanceId}/{Name}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "Name", value: request.name, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => predefinedAttributesRequestUpdatePredefinedAttributeSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: PredefinedAttributes.UpdatePredefinedAttributeError,
      },
      options,
    );
  }
}

export namespace PredefinedAttributes {
  export type CreatePredefinedAttributeRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: PredefinedAttributesRequest;
  };

  export class CreatePredefinedAttributeError extends ApiError {
    declare readonly payload:
      | Declared<"duplicateResourceException", DuplicateResourceException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePredefinedAttributeError> = [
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

  export type DeletePredefinedAttributeRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The name of the predefined attribute. */
    name: string;
  };

  export class DeletePredefinedAttributeError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceInUseException", ResourceInUseException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePredefinedAttributeError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DescribePredefinedAttributeRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The name of the predefined attribute. */
    name: string;
  };

  export class DescribePredefinedAttributeError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribePredefinedAttributeError> = [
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

  export type ListPredefinedAttributesRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListPredefinedAttributesError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPredefinedAttributesError> = [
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

  export type UpdatePredefinedAttributeRequest = {
    /**
     * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The name of the predefined attribute. */
    name: string;
    body?: PredefinedAttributesRequestUpdatePredefinedAttribute;
  };

  export class UpdatePredefinedAttributeError extends ApiError {
    declare readonly payload:
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePredefinedAttributeError> = [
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
