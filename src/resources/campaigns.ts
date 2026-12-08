import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { campaignsRequestSchema, type CampaignsRequest } from "../models/campaigns-request.js";
import {
  connectCampaignsAccessDeniedExceptionSchema,
  type ConnectCampaignsAccessDeniedException,
} from "../models/connect-campaigns-access-denied-exception.js";
import {
  connectCampaignsConflictExceptionSchema,
  type ConnectCampaignsConflictException,
} from "../models/connect-campaigns-conflict-exception.js";
import {
  connectCampaignsDescribeCampaignResponseSchema,
  type ConnectCampaignsDescribeCampaignResponse,
} from "../models/connect-campaigns-describe-campaign-response.js";
import {
  connectCampaignsInternalServerExceptionSchema,
  type ConnectCampaignsInternalServerException,
} from "../models/connect-campaigns-internal-server-exception.js";
import {
  connectCampaignsResourceNotFoundExceptionSchema,
  type ConnectCampaignsResourceNotFoundException,
} from "../models/connect-campaigns-resource-not-found-exception.js";
import {
  connectCampaignsServiceQuotaExceededExceptionSchema,
  type ConnectCampaignsServiceQuotaExceededException,
} from "../models/connect-campaigns-service-quota-exceeded-exception.js";
import {
  connectCampaignsThrottlingExceptionSchema,
  type ConnectCampaignsThrottlingException,
} from "../models/connect-campaigns-throttling-exception.js";
import {
  connectCampaignsValidationExceptionSchema,
  type ConnectCampaignsValidationException,
} from "../models/connect-campaigns-validation-exception.js";
import {
  createCampaignResponseSchema,
  type CreateCampaignResponse,
} from "../models/create-campaign-response.js";
import {
  describeCampaignResponseSchema,
  type DescribeCampaignResponse,
} from "../models/describe-campaign-response.js";
import { v2CampaignsRequestSchema, type V2CampaignsRequest } from "../models/v2-campaigns-request.js";
import type { Servers } from "../servers.js";

export class Campaigns {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Campaign
   *
   * @remarks
   * Creates a campaign for the specified Amazon Connect account. This API is idempotent.
   *
   * @returns Success
   *
   * @throws {@link Campaigns.CreateCampaignError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCampaign(
    request: Campaigns.CreateCampaignRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateCampaignResponse, Campaigns.CreateCampaignError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi("/campaigns"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => campaignsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createCampaignResponseSchema },
        errorFactory: Campaigns.CreateCampaignError,
      },
      options,
    );
  }

  /**
   * Create Campaign
   *
   * @remarks
   * Creates a campaign for the specified Amazon Connect account. This API is idempotent.
   *
   * @returns Success
   *
   * @throws {@link Campaigns.CreateCampaign1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCampaign1(
    request: Campaigns.CreateCampaign1Request = {},
    options?: RequestOptions,
  ): ApiPromise<CreateCampaignResponse, Campaigns.CreateCampaign1Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi("/v2/campaigns"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2CampaignsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createCampaignResponseSchema },
        errorFactory: Campaigns.CreateCampaign1Error,
      },
      options,
    );
  }

  /**
   * Delete Campaign
   *
   * @remarks
   * Deletes a campaign from the specified Amazon Connect account.
   *
   * @returns Success
   *
   * @throws {@link Campaigns.DeleteCampaignError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCampaign(
    request: Campaigns.DeleteCampaignRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Campaigns.DeleteCampaignError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi("/campaigns/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Campaigns.DeleteCampaignError,
      },
      options,
    );
  }

  /**
   * Delete Campaign
   *
   * @remarks
   * Deletes a campaign from the specified Amazon Connect account.
   *
   * @returns Success
   *
   * @throws {@link Campaigns.DeleteCampaign1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCampaign1(
    request: Campaigns.DeleteCampaign1Request,
    options?: RequestOptions,
  ): ApiPromise<string, Campaigns.DeleteCampaign1Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi("/v2/campaigns/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Campaigns.DeleteCampaign1Error,
      },
      options,
    );
  }

  /**
   * Describe Campaign
   *
   * @remarks
   * Describes the specific campaign.
   *
   * @returns Success
   *
   * @throws {@link Campaigns.DescribeCampaignError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeCampaign(
    request: Campaigns.DescribeCampaignRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeCampaignResponse, Campaigns.DescribeCampaignError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi("/campaigns/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeCampaignResponseSchema },
        errorFactory: Campaigns.DescribeCampaignError,
      },
      options,
    );
  }

  /**
   * Describe Campaign
   *
   * @remarks
   * Describes the specific campaign.
   *
   * @returns Success
   *
   * @throws {@link Campaigns.DescribeCampaign1Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeCampaign1(
    request: Campaigns.DescribeCampaign1Request,
    options?: RequestOptions,
  ): ApiPromise<ConnectCampaignsDescribeCampaignResponse, Campaigns.DescribeCampaign1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi("/v2/campaigns/{id}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: connectCampaignsDescribeCampaignResponseSchema },
        errorFactory: Campaigns.DescribeCampaign1Error,
      },
      options,
    );
  }
}

export namespace Campaigns {
  export type CreateCampaignRequest = {
    body?: CampaignsRequest;
  };

  export class CreateCampaignError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsConflictException", ConnectCampaignsConflictException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<
          "connectCampaignsServiceQuotaExceededException",
          ConnectCampaignsServiceQuotaExceededException
        >
      | Declared<"connectCampaignsThrottlingException", ConnectCampaignsThrottlingException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCampaignError> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "connectCampaignsConflictException",
        decode: { kind: "json", schema: connectCampaignsConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "connectCampaignsServiceQuotaExceededException",
        decode: { kind: "json", schema: connectCampaignsServiceQuotaExceededExceptionSchema },
      },
      {
        on: 429,
        kind: "connectCampaignsThrottlingException",
        decode: { kind: "json", schema: connectCampaignsThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type CreateCampaign1Request = {
    body?: V2CampaignsRequest;
  };

  export class CreateCampaign1Error extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsConflictException", ConnectCampaignsConflictException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<
          "connectCampaignsServiceQuotaExceededException",
          ConnectCampaignsServiceQuotaExceededException
        >
      | Declared<"connectCampaignsThrottlingException", ConnectCampaignsThrottlingException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCampaign1Error> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "connectCampaignsConflictException",
        decode: { kind: "json", schema: connectCampaignsConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 402,
        kind: "connectCampaignsServiceQuotaExceededException",
        decode: { kind: "json", schema: connectCampaignsServiceQuotaExceededExceptionSchema },
      },
      {
        on: 429,
        kind: "connectCampaignsThrottlingException",
        decode: { kind: "json", schema: connectCampaignsThrottlingExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type DeleteCampaignRequest = {
    id: string;
  };

  export class DeleteCampaignError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCampaignError> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type DeleteCampaign1Request = {
    id: string;
  };

  export class DeleteCampaign1Error extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCampaign1Error> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type DescribeCampaignRequest = {
    id: string;
  };

  export class DescribeCampaignError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeCampaignError> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type DescribeCampaign1Request = {
    id: string;
  };

  export class DescribeCampaign1Error extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeCampaign1Error> = [
      {
        on: 403,
        kind: "connectCampaignsAccessDeniedException",
        decode: { kind: "json", schema: connectCampaignsAccessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "connectCampaignsInternalServerException",
        decode: { kind: "json", schema: connectCampaignsInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "connectCampaignsResourceNotFoundException",
        decode: { kind: "json", schema: connectCampaignsResourceNotFoundExceptionSchema },
      },
      {
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }
}
