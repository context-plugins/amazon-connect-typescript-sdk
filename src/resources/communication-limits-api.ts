import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  connectCampaignsAccessDeniedExceptionSchema,
  type ConnectCampaignsAccessDeniedException,
} from "../models/connect-campaigns-access-denied-exception.js";
import {
  connectCampaignsConflictExceptionSchema,
  type ConnectCampaignsConflictException,
} from "../models/connect-campaigns-conflict-exception.js";
import {
  connectCampaignsInternalServerExceptionSchema,
  type ConnectCampaignsInternalServerException,
} from "../models/connect-campaigns-internal-server-exception.js";
import {
  connectCampaignsResourceNotFoundExceptionSchema,
  type ConnectCampaignsResourceNotFoundException,
} from "../models/connect-campaigns-resource-not-found-exception.js";
import {
  connectCampaignsValidationExceptionSchema,
  type ConnectCampaignsValidationException,
} from "../models/connect-campaigns-validation-exception.js";
import {
  getInstanceCommunicationLimitsResponseSchema,
  type GetInstanceCommunicationLimitsResponse,
} from "../models/get-instance-communication-limits-response.js";
import {
  v2CampaignsCommunicationLimitsRequestSchema,
  type V2CampaignsCommunicationLimitsRequest,
} from "../models/v2-campaigns-communication-limits-request.js";
import {
  v2ConnectInstanceCommunicationLimitsRequestSchema,
  type V2ConnectInstanceCommunicationLimitsRequest,
} from "../models/v2-connect-instance-communication-limits-request.js";
import type { Servers } from "../servers.js";

export class CommunicationLimitsApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Campaign Communication Limits
   *
   * @remarks
   * Deletes the communication limits config for a campaign. This API is idempotent.
   *
   * @returns Success
   *
   * @throws {@link CommunicationLimitsApi.DeleteCampaignCommunicationLimitsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCampaignCommunicationLimits(
    request: CommunicationLimitsApi.DeleteCampaignCommunicationLimitsRequest,
    options?: RequestOptions,
  ): ApiPromise<string, CommunicationLimitsApi.DeleteCampaignCommunicationLimitsError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi(
          "/v2/campaigns/{id}/communication-limits",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [{ name: "config", value: request.config, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: CommunicationLimitsApi.DeleteCampaignCommunicationLimitsError,
      },
      options,
    );
  }

  /**
   * Get Instance Communication Limits
   *
   * @remarks
   * Get the instance communication limits.
   *
   * @returns Success
   *
   * @throws {@link CommunicationLimitsApi.GetInstanceCommunicationLimitsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getInstanceCommunicationLimits(
    request: CommunicationLimitsApi.GetInstanceCommunicationLimitsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    GetInstanceCommunicationLimitsResponse,
    CommunicationLimitsApi.GetInstanceCommunicationLimitsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi(
          "/v2/connect-instance/{connectInstanceId}/communication-limits",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "connectInstanceId", value: request.connectInstanceId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getInstanceCommunicationLimitsResponseSchema },
        errorFactory: CommunicationLimitsApi.GetInstanceCommunicationLimitsError,
      },
      options,
    );
  }

  /**
   * Put Instance Communication Limits
   *
   * @remarks
   * Put the instance communication limits. This API is idempotent.
   *
   * @returns Success
   *
   * @throws {@link CommunicationLimitsApi.PutInstanceCommunicationLimitsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putInstanceCommunicationLimits(
    request: CommunicationLimitsApi.PutInstanceCommunicationLimitsRequest,
    options?: RequestOptions,
  ): ApiPromise<string, CommunicationLimitsApi.PutInstanceCommunicationLimitsError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi(
          "/v2/connect-instance/{connectInstanceId}/communication-limits",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "connectInstanceId", value: request.connectInstanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2ConnectInstanceCommunicationLimitsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: CommunicationLimitsApi.PutInstanceCommunicationLimitsError,
      },
      options,
    );
  }

  /**
   * Update Campaign Communication Limits
   *
   * @remarks
   * Updates the communication limits config for a campaign. This API is idempotent.
   *
   * @returns Success
   *
   * @throws {@link CommunicationLimitsApi.UpdateCampaignCommunicationLimitsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCampaignCommunicationLimits(
    request: CommunicationLimitsApi.UpdateCampaignCommunicationLimitsRequest,
    options?: RequestOptions,
  ): ApiPromise<string, CommunicationLimitsApi.UpdateCampaignCommunicationLimitsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi(
          "/v2/campaigns/{id}/communication-limits",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2CampaignsCommunicationLimitsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: CommunicationLimitsApi.UpdateCampaignCommunicationLimitsError,
      },
      options,
    );
  }
}

export namespace CommunicationLimitsApi {
  export type DeleteCampaignCommunicationLimitsRequest = {
    id: string;
    config: string;
  };

  export class DeleteCampaignCommunicationLimitsError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsConflictException", ConnectCampaignsConflictException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCampaignCommunicationLimitsError> = [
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
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type GetInstanceCommunicationLimitsRequest = {
    connectInstanceId: string;
  };

  export class GetInstanceCommunicationLimitsError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInstanceCommunicationLimitsError> = [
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

  export type PutInstanceCommunicationLimitsRequest = {
    connectInstanceId: string;
    body?: V2ConnectInstanceCommunicationLimitsRequest;
  };

  export class PutInstanceCommunicationLimitsError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsConflictException", ConnectCampaignsConflictException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutInstanceCommunicationLimitsError> = [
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
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }

  export type UpdateCampaignCommunicationLimitsRequest = {
    id: string;
    body?: V2CampaignsCommunicationLimitsRequest;
  };

  export class UpdateCampaignCommunicationLimitsError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsConflictException", ConnectCampaignsConflictException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCampaignCommunicationLimitsError> = [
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
        on: 400,
        kind: "connectCampaignsValidationException",
        decode: { kind: "json", schema: connectCampaignsValidationExceptionSchema },
      },
    ];
  }
}
