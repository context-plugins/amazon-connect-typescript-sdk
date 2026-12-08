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
  connectCampaignsThrottlingExceptionSchema,
  type ConnectCampaignsThrottlingException,
} from "../models/connect-campaigns-throttling-exception.js";
import {
  connectCampaignsValidationExceptionSchema,
  type ConnectCampaignsValidationException,
} from "../models/connect-campaigns-validation-exception.js";
import {
  connectInstanceOnboardingRequestSchema,
  type ConnectInstanceOnboardingRequest,
} from "../models/connect-instance-onboarding-request.js";
import {
  getInstanceOnboardingJobStatusResponseSchema,
  type GetInstanceOnboardingJobStatusResponse,
} from "../models/get-instance-onboarding-job-status-response.js";
import {
  invalidStateExceptionSchema,
  type InvalidStateException,
} from "../models/invalid-state-exception.js";
import {
  startInstanceOnboardingJobResponseSchema,
  type StartInstanceOnboardingJobResponse,
} from "../models/start-instance-onboarding-job-response.js";
import {
  v2ConnectInstanceOnboardingRequestSchema,
  type V2ConnectInstanceOnboardingRequest,
} from "../models/v2-connect-instance-onboarding-request.js";
import type { Servers } from "../servers.js";

export class Onboarding {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Instance Onboarding Job
   *
   * @remarks
   * Delete the Connect Campaigns onboarding job for the specified Amazon Connect instance.
   *
   * @returns Success
   *
   * @throws {@link Onboarding.DeleteInstanceOnboardingJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteInstanceOnboardingJob(
    request: Onboarding.DeleteInstanceOnboardingJobRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Onboarding.DeleteInstanceOnboardingJobError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi(
          "/connect-instance/{connectInstanceId}/onboarding",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "connectInstanceId", value: request.connectInstanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Onboarding.DeleteInstanceOnboardingJobError,
      },
      options,
    );
  }

  /**
   * Delete Instance Onboarding Job
   *
   * @remarks
   * Delete the Connect Campaigns onboarding job for the specified Amazon Connect instance.
   *
   * @returns Success
   *
   * @throws {@link Onboarding.DeleteInstanceOnboardingJob1Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteInstanceOnboardingJob1(
    request: Onboarding.DeleteInstanceOnboardingJob1Request,
    options?: RequestOptions,
  ): ApiPromise<string, Onboarding.DeleteInstanceOnboardingJob1Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi(
          "/v2/connect-instance/{connectInstanceId}/onboarding",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "connectInstanceId", value: request.connectInstanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Onboarding.DeleteInstanceOnboardingJob1Error,
      },
      options,
    );
  }

  /**
   * Get Instance Onboarding Job Status
   *
   * @remarks
   * Get the specific instance onboarding job status.
   *
   * @returns Success
   *
   * @throws {@link Onboarding.GetInstanceOnboardingJobStatusError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getInstanceOnboardingJobStatus(
    request: Onboarding.GetInstanceOnboardingJobStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<GetInstanceOnboardingJobStatusResponse, Onboarding.GetInstanceOnboardingJobStatusError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi(
          "/connect-instance/{connectInstanceId}/onboarding",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "connectInstanceId", value: request.connectInstanceId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getInstanceOnboardingJobStatusResponseSchema },
        errorFactory: Onboarding.GetInstanceOnboardingJobStatusError,
      },
      options,
    );
  }

  /**
   * Get Instance Onboarding Job Status
   *
   * @remarks
   * Get the specific instance onboarding job status.
   *
   * @returns Success
   *
   * @throws {@link Onboarding.GetInstanceOnboardingJobStatus1Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getInstanceOnboardingJobStatus1(
    request: Onboarding.GetInstanceOnboardingJobStatus1Request,
    options?: RequestOptions,
  ): ApiPromise<GetInstanceOnboardingJobStatusResponse, Onboarding.GetInstanceOnboardingJobStatus1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi(
          "/v2/connect-instance/{connectInstanceId}/onboarding",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "connectInstanceId", value: request.connectInstanceId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getInstanceOnboardingJobStatusResponseSchema },
        errorFactory: Onboarding.GetInstanceOnboardingJobStatus1Error,
      },
      options,
    );
  }

  /**
   * Start Instance Onboarding Job
   *
   * @remarks
   * Onboard the specific Amazon Connect instance to Connect Campaigns.
   *
   * @returns Success
   *
   * @throws {@link Onboarding.StartInstanceOnboardingJobError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startInstanceOnboardingJob(
    request: Onboarding.StartInstanceOnboardingJobRequest,
    options?: RequestOptions,
  ): ApiPromise<StartInstanceOnboardingJobResponse, Onboarding.StartInstanceOnboardingJobError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi(
          "/connect-instance/{connectInstanceId}/onboarding",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "connectInstanceId", value: request.connectInstanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => connectInstanceOnboardingRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startInstanceOnboardingJobResponseSchema },
        errorFactory: Onboarding.StartInstanceOnboardingJobError,
      },
      options,
    );
  }

  /**
   * Start Instance Onboarding Job
   *
   * @remarks
   * Onboard the specific Amazon Connect instance to Connect Campaigns.
   *
   * @returns Success
   *
   * @throws {@link Onboarding.StartInstanceOnboardingJob1Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startInstanceOnboardingJob1(
    request: Onboarding.StartInstanceOnboardingJob1Request,
    options?: RequestOptions,
  ): ApiPromise<StartInstanceOnboardingJobResponse, Onboarding.StartInstanceOnboardingJob1Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.defaultAmazonConnectServiceCampaignsApi(
          "/v2/connect-instance/{connectInstanceId}/onboarding",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "connectInstanceId", value: request.connectInstanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => v2ConnectInstanceOnboardingRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startInstanceOnboardingJobResponseSchema },
        errorFactory: Onboarding.StartInstanceOnboardingJob1Error,
      },
      options,
    );
  }
}

export namespace Onboarding {
  export type DeleteInstanceOnboardingJobRequest = {
    connectInstanceId: string;
  };

  export class DeleteInstanceOnboardingJobError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"invalidStateException", InvalidStateException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteInstanceOnboardingJobError> = [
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
        on: 409,
        kind: "invalidStateException",
        decode: { kind: "json", schema: invalidStateExceptionSchema },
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

  export type DeleteInstanceOnboardingJob1Request = {
    connectInstanceId: string;
  };

  export class DeleteInstanceOnboardingJob1Error extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"invalidStateException", InvalidStateException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteInstanceOnboardingJob1Error> = [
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
        on: 409,
        kind: "invalidStateException",
        decode: { kind: "json", schema: invalidStateExceptionSchema },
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

  export type GetInstanceOnboardingJobStatusRequest = {
    connectInstanceId: string;
  };

  export class GetInstanceOnboardingJobStatusError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInstanceOnboardingJobStatusError> = [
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

  export type GetInstanceOnboardingJobStatus1Request = {
    connectInstanceId: string;
  };

  export class GetInstanceOnboardingJobStatus1Error extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetInstanceOnboardingJobStatus1Error> = [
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

  export type StartInstanceOnboardingJobRequest = {
    connectInstanceId: string;
    body?: ConnectInstanceOnboardingRequest;
  };

  export class StartInstanceOnboardingJobError extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsConflictException", ConnectCampaignsConflictException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsThrottlingException", ConnectCampaignsThrottlingException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartInstanceOnboardingJobError> = [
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

  export type StartInstanceOnboardingJob1Request = {
    connectInstanceId: string;
    body?: V2ConnectInstanceOnboardingRequest;
  };

  export class StartInstanceOnboardingJob1Error extends ApiError {
    declare readonly payload:
      | Declared<"connectCampaignsAccessDeniedException", ConnectCampaignsAccessDeniedException>
      | Declared<"connectCampaignsConflictException", ConnectCampaignsConflictException>
      | Declared<"connectCampaignsInternalServerException", ConnectCampaignsInternalServerException>
      | Declared<"connectCampaignsResourceNotFoundException", ConnectCampaignsResourceNotFoundException>
      | Declared<"connectCampaignsThrottlingException", ConnectCampaignsThrottlingException>
      | Declared<"connectCampaignsValidationException", ConnectCampaignsValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartInstanceOnboardingJob1Error> = [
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
}
