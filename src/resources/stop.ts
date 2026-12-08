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
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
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
  connectCampaignsThrottlingExceptionSchema,
  type ConnectCampaignsThrottlingException,
} from "../models/connect-campaigns-throttling-exception.js";
import {
  connectCampaignsValidationExceptionSchema,
  type ConnectCampaignsValidationException,
} from "../models/connect-campaigns-validation-exception.js";
import {
  profileInternalServerExceptionSchema,
  type ProfileInternalServerException,
} from "../models/profile-internal-server-exception.js";
import {
  profileResourceNotFoundExceptionSchema,
  type ProfileResourceNotFoundException,
} from "../models/profile-resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class Stop {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Stop Campaign
   *
   * @remarks
   * Stops a campaign for the specified Amazon Connect account.
   *
   * @returns Success
   *
   * @throws {@link Stop.StopCampaignError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopCampaign(
    request: Stop.StopCampaignRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Stop.StopCampaignError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi("/campaigns/{id}/stop"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Stop.StopCampaignError,
      },
      options,
    );
  }

  /**
   * Stop Campaign
   *
   * @remarks
   * Stops a campaign for the specified Amazon Connect account.
   *
   * @returns Success
   *
   * @throws {@link Stop.StopCampaign1Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopCampaign1(
    request: Stop.StopCampaign1Request,
    options?: RequestOptions,
  ): ApiPromise<string, Stop.StopCampaign1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi("/v2/campaigns/{id}/stop"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Stop.StopCampaign1Error,
      },
      options,
    );
  }

  /**
   * Stop Recommender
   *
   * @remarks
   * Stops a recommender, suspending its ability to generate recommendations. The recommender can be
   * restarted later using StartRecommender.
   *
   * @returns Success
   *
   * @throws {@link Stop.StopRecommenderError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopRecommender(
    request: Stop.StopRecommenderRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Stop.StopRecommenderError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/recommenders/{RecommenderName}/stop"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "RecommenderName", value: request.recommenderName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Stop.StopRecommenderError,
      },
      options,
    );
  }

  /**
   * Stop Upload Job
   *
   * @remarks
   * This API stops the processing of an upload job.
   *
   * @returns Success
   *
   * @throws {@link Stop.StopUploadJobError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopUploadJob(
    request: Stop.StopUploadJobRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Stop.StopUploadJobError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/upload-jobs/{JobId}/stop"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "JobId", value: request.jobId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Stop.StopUploadJobError,
      },
      options,
    );
  }
}

export namespace Stop {
  export type StopCampaignRequest = {
    id: string;
  };

  export class StopCampaignError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsConflictException", ConnectCampaignsConflictException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsThrottlingException", ConnectCampaignsThrottlingException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopCampaignError> = [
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

  export type StopCampaign1Request = {
    id: string;
  };

  export class StopCampaign1Error extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsConflictException", ConnectCampaignsConflictException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsThrottlingException", ConnectCampaignsThrottlingException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopCampaign1Error> = [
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

  export type StopRecommenderRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The name of the recommender to stop. */
    recommenderName: string;
  };

  export class StopRecommenderError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopRecommenderError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type StopUploadJobRequest = {
    /** The unique name of the domain containing the upload job to stop. */
    domainName: string;
    /** The unique identifier of the upload job to stop. */
    jobId: string;
  };

  export class StopUploadJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopUploadJobError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "profileInternalServerException",
        decode: { kind: "json", schema: profileInternalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "profileResourceNotFoundException",
        decode: { kind: "json", schema: profileResourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }
}
