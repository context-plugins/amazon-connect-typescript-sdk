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
  claimPhoneNumberResponseSchema,
  type ClaimPhoneNumberResponse,
} from "../models/claim-phone-number-response.js";
import {
  describePhoneNumberResponseSchema,
  type DescribePhoneNumberResponse,
} from "../models/describe-phone-number-response.js";
import { idempotencyExceptionSchema, type IdempotencyException } from "../models/idempotency-exception.js";
import {
  importPhoneNumberResponseSchema,
  type ImportPhoneNumberResponse,
} from "../models/import-phone-number-response.js";
import {
  internalServiceExceptionSchema,
  type InternalServiceException,
} from "../models/internal-service-exception.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import {
  listPhoneNumbersV2ResponseSchema,
  type ListPhoneNumbersV2Response,
} from "../models/list-phone-numbers-v2-response.js";
import {
  phoneNumberClaimRequestSchema,
  type PhoneNumberClaimRequest,
} from "../models/phone-number-claim-request.js";
import {
  phoneNumberImportRequestSchema,
  type PhoneNumberImportRequest,
} from "../models/phone-number-import-request.js";
import {
  phoneNumberListRequestSchema,
  type PhoneNumberListRequest,
} from "../models/phone-number-list-request.js";
import { phoneNumberRequestSchema, type PhoneNumberRequest } from "../models/phone-number-request.js";
import {
  phoneNumberSearchAvailableRequestSchema,
  type PhoneNumberSearchAvailableRequest,
} from "../models/phone-number-search-available-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  searchAvailablePhoneNumbersResponseSchema,
  type SearchAvailablePhoneNumbersResponse,
} from "../models/search-available-phone-numbers-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updatePhoneNumberResponseSchema,
  type UpdatePhoneNumberResponse,
} from "../models/update-phone-number-response.js";
import type { Servers } from "../servers.js";

export class PhoneNumber {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Claim Phone Number
   *
   * @remarks
   * Claims an available phone number to your Connect Customer instance or traffic distribution
   * group. You can call this API only in the same Amazon Web Services Region where the Connect
   * Customer instance or traffic distribution group was created. For more information about how to
   * use this operation, see Claim a phone number in your country and Claim phone numbers to traffic
   * distribution groups in the Connect Customer Administrator Guide. You can call the
   * SearchAvailablePhoneNumbers API for available phone numbers that you can claim. Call the
   * DescribePhoneNumber API to verify the status of a previous ClaimPhoneNumber operation. If you
   * plan to claim and release numbers frequently, contact us for a service quota exception.
   * Otherwise, it is possible you will be blocked from claiming and releasing any more numbers
   * until up to 180 days past the oldest number released has expired. By default you can claim and
   * release up to 200% of your maximum number of active phone numbers. If you claim and release
   * phone numbers using the UI or API during a rolling 180 day cycle that exceeds 200% of your
   * phone number service level quota, you will be blocked from claiming any more numbers until 180
   * days past
   *
   * @returns Success
   *
   * @throws {@link PhoneNumber.ClaimPhoneNumberError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  claimPhoneNumber(
    request: PhoneNumber.ClaimPhoneNumberRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ClaimPhoneNumberResponse, PhoneNumber.ClaimPhoneNumberError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/phone-number/claim"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => phoneNumberClaimRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: claimPhoneNumberResponseSchema },
        errorFactory: PhoneNumber.ClaimPhoneNumberError,
      },
      options,
    );
  }

  /**
   * Describe Phone Number
   *
   * @remarks
   * Gets details and status of a phone number that’s claimed to your Connect Customer instance or
   * traffic distribution group. If the number is claimed to a traffic distribution group, and you
   * are calling in the Amazon Web Services Region where the traffic distribution group was created,
   * you can use either a phone number ARN or UUID value for the PhoneNumberId URI request
   * parameter. However, if the number is claimed to a traffic distribution group and you are
   * calling this API in the alternate Amazon Web Services Region associated with the traffic
   * distribution group, you must provide a full phone number ARN. If a UUID is provided in this
   * scenario, you receive a ResourceNotFoundException.
   *
   * @returns Success
   *
   * @throws {@link PhoneNumber.DescribePhoneNumberError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describePhoneNumber(
    request: PhoneNumber.DescribePhoneNumberRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribePhoneNumberResponse, PhoneNumber.DescribePhoneNumberError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/phone-number/{PhoneNumberId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PhoneNumberId", value: request.phoneNumberId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describePhoneNumberResponseSchema },
        errorFactory: PhoneNumber.DescribePhoneNumberError,
      },
      options,
    );
  }

  /**
   * Import Phone Number
   *
   * @remarks
   * Imports a claimed phone number from an external service, such as Amazon Web Services End User
   * Messaging, into an Connect Customer instance. You can call this API only in the same Amazon Web
   * Services Region where the Connect Customer instance was created. Call the DescribePhoneNumber
   * API to verify the status of a previous ImportPhoneNumber operation. If you plan to claim or
   * import numbers and then release numbers frequently, contact us for a service quota exception.
   * Otherwise, it is possible you will be blocked from claiming and releasing any more numbers
   * until up to 180 days past the oldest number released has expired. By default you can claim or
   * import and then release up to 200% of your maximum number of active phone numbers. If you claim
   * or import and then release phone numbers using the UI or API during a rolling 180 day cycle
   * that exceeds 200% of your phone number service level quota, you will be blocked from claiming
   * or importing any more numbers until 180 days past the oldest number released has expired. For
   * example, if you already have 99 claimed or imported numbers and a service level quota of 99
   * phone numbers, and in any 180 day period you release 99, claim 99, and then r
   *
   * @returns Success
   *
   * @throws {@link PhoneNumber.ImportPhoneNumberError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  importPhoneNumber(
    request: PhoneNumber.ImportPhoneNumberRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ImportPhoneNumberResponse, PhoneNumber.ImportPhoneNumberError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/phone-number/import"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => phoneNumberImportRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: importPhoneNumberResponseSchema },
        errorFactory: PhoneNumber.ImportPhoneNumberError,
      },
      options,
    );
  }

  /**
   * List Phone Numbers V2
   *
   * @remarks
   * Lists phone numbers claimed to your Connect Customer instance or traffic distribution group. If
   * the provided TargetArn is a traffic distribution group, you can call this API in both Amazon
   * Web Services Regions associated with traffic distribution group. For more information about
   * phone numbers, see Set Up Phone Numbers for Your Contact Center in the Connect Customer
   * Administrator Guide. When given an instance ARN, ListPhoneNumbersV2 returns only the phone
   * numbers claimed to the instance. When given a traffic distribution group ARN ListPhoneNumbersV2
   * returns only the phone numbers claimed to the traffic distribution group.
   *
   * @returns Success
   *
   * @throws {@link PhoneNumber.ListPhoneNumbersV2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listPhoneNumbersV2(
    request: PhoneNumber.ListPhoneNumbersV2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ListPhoneNumbersV2Response, PhoneNumber.ListPhoneNumbersV2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/phone-number/list"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => phoneNumberListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listPhoneNumbersV2ResponseSchema },
        errorFactory: PhoneNumber.ListPhoneNumbersV2Error,
      },
      options,
    );
  }

  /**
   * Release Phone Number
   *
   * @remarks
   * Releases a phone number previously claimed to an Connect Customer instance or traffic
   * distribution group. You can call this API only in the Amazon Web Services Region where the
   * number was claimed. To release phone numbers from a traffic distribution group, use the
   * ReleasePhoneNumber API, not the Connect Customer admin website. After releasing a phone number,
   * the phone number enters into a cooldown period for up to 180 days. It cannot be searched for or
   * claimed again until the period has ended. If you accidentally release a phone number, contact
   * Amazon Web Services Support. If you plan to claim and release numbers frequently, contact us
   * for a service quota exception. Otherwise, it is possible you will be blocked from claiming and
   * releasing any more numbers until up to 180 days past the oldest number released has expired. By
   * default you can claim and release up to 200% of your maximum number of active phone numbers. If
   * you claim and release phone numbers using the UI or API during a rolling 180 day cycle that
   * exceeds 200% of your phone number service level quota, you will be blocked from claiming any
   * more numbers until 180 days past the oldest number released has expired. For example
   *
   * @returns Success
   *
   * @throws {@link PhoneNumber.ReleasePhoneNumberError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  releasePhoneNumber(
    request: PhoneNumber.ReleasePhoneNumberRequest,
    options?: RequestOptions,
  ): ApiPromise<string, PhoneNumber.ReleasePhoneNumberError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/phone-number/{PhoneNumberId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PhoneNumberId", value: request.phoneNumberId, schema: s.string() }],
        query: [{ name: "clientToken", value: request.clientToken, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: PhoneNumber.ReleasePhoneNumberError,
      },
      options,
    );
  }

  /**
   * Search Available Phone Numbers
   *
   * @remarks
   * Searches for available phone numbers that you can claim to your Connect Customer instance or
   * traffic distribution group. If the provided TargetArn is a traffic distribution group, you can
   * call this API in both Amazon Web Services Regions associated with the traffic distribution
   * group.
   *
   * @returns Success
   *
   * @throws {@link PhoneNumber.SearchAvailablePhoneNumbersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchAvailablePhoneNumbers(
    request: PhoneNumber.SearchAvailablePhoneNumbersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<SearchAvailablePhoneNumbersResponse, PhoneNumber.SearchAvailablePhoneNumbersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/phone-number/search-available"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => phoneNumberSearchAvailableRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchAvailablePhoneNumbersResponseSchema },
        errorFactory: PhoneNumber.SearchAvailablePhoneNumbersError,
      },
      options,
    );
  }

  /**
   * Update Phone Number
   *
   * @remarks
   * Updates your claimed phone number from its current Connect Customer instance or traffic
   * distribution group to another Connect Customer instance or traffic distribution group in the
   * same Amazon Web Services Region. After using this API, you must verify that the phone number is
   * attached to the correct flow in the target instance or traffic distribution group. You need to
   * do this because the API switches only the phone number to a new instance or traffic
   * distribution group. It doesn't migrate the flow configuration of the phone number, too. You can
   * call DescribePhoneNumber API to verify the status of a previous UpdatePhoneNumber operation.
   *
   * @returns Success
   *
   * @throws {@link PhoneNumber.UpdatePhoneNumberError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updatePhoneNumber(
    request: PhoneNumber.UpdatePhoneNumberRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdatePhoneNumberResponse, PhoneNumber.UpdatePhoneNumberError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/phone-number/{PhoneNumberId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "PhoneNumberId", value: request.phoneNumberId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => phoneNumberRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updatePhoneNumberResponseSchema },
        errorFactory: PhoneNumber.UpdatePhoneNumberError,
      },
      options,
    );
  }
}

export namespace PhoneNumber {
  export type ClaimPhoneNumberRequest = {
    body?: PhoneNumberClaimRequest;
  };

  export class ClaimPhoneNumberError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"idempotencyException", IdempotencyException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ClaimPhoneNumberError> = [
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

  export type DescribePhoneNumberRequest = {
    /** A unique identifier for the phone number. */
    phoneNumberId: string;
  };

  export class DescribePhoneNumberError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribePhoneNumberError> = [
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

  export type ImportPhoneNumberRequest = {
    body?: PhoneNumberImportRequest;
  };

  export class ImportPhoneNumberError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"idempotencyException", IdempotencyException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ImportPhoneNumberError> = [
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

  export type ListPhoneNumbersV2Request = {
    body?: PhoneNumberListRequest;
  };

  export class ListPhoneNumbersV2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPhoneNumbersV2Error> = [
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

  export type ReleasePhoneNumberRequest = {
    /** A unique identifier for the phone number. */
    phoneNumberId: string;
    /**
     * A unique, case-sensitive identifier that you provide to ensure the idempotency of the
     * request. If not provided, the Amazon Web Services SDK populates this field. For more
     * information about idempotency, see Making retries safe with idempotent APIs.
     */
    clientToken?: string;
  };

  export class ReleasePhoneNumberError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"idempotencyException", IdempotencyException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ReleasePhoneNumberError> = [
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

  export type SearchAvailablePhoneNumbersRequest = {
    body?: PhoneNumberSearchAvailableRequest;
  };

  export class SearchAvailablePhoneNumbersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchAvailablePhoneNumbersError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdatePhoneNumberRequest = {
    /** A unique identifier for the phone number. */
    phoneNumberId: string;
    body?: PhoneNumberRequest;
  };

  export class UpdatePhoneNumberError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"idempotencyException", IdempotencyException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePhoneNumberError> = [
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
