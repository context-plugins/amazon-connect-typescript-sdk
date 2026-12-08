import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonConnectServiceSpeakerEnrollmentJobApiSchema,
  type XAmzTargetAmazonConnectServiceSpeakerEnrollmentJobApi,
} from "../models/xamz-target-amazon-connect-service-speaker-enrollment-job-api.js";
import {
  xAmzTargetListSpeakerEnrollmentJobsSchema,
  type XAmzTargetListSpeakerEnrollmentJobs,
} from "../models/xamz-target-list-speaker-enrollment-jobs.js";
import {
  xAmzTargetStartSpeakerEnrollmentJobSchema,
  type XAmzTargetStartSpeakerEnrollmentJob,
} from "../models/xamz-target-start-speaker-enrollment-job.js";
import type { Servers } from "../servers.js";

export class SpeakerEnrollmentJobApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Speaker Enrollment Job
   *
   * @remarks
   * Describes the specified speaker enrollment job.
   *
   * @returns Success
   *
   * @throws {@link SpeakerEnrollmentJobApi.DescribeSpeakerEnrollmentJobError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeSpeakerEnrollmentJob(
    request: SpeakerEnrollmentJobApi.DescribeSpeakerEnrollmentJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SpeakerEnrollmentJobApi.DescribeSpeakerEnrollmentJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#DescribeSpeakerEnrollmentJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonConnectServiceSpeakerEnrollmentJobApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SpeakerEnrollmentJobApi.DescribeSpeakerEnrollmentJobError,
      },
      options,
    );
  }

  /**
   * List Speaker Enrollment Jobs
   *
   * @remarks
   * Lists all the speaker enrollment jobs in the domain with the specified JobStatus. If JobStatus
   * is not provided, this lists all jobs with all possible speaker enrollment job statuses.
   *
   * @returns Success
   *
   * @throws {@link SpeakerEnrollmentJobApi.ListSpeakerEnrollmentJobsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSpeakerEnrollmentJobs(
    request: SpeakerEnrollmentJobApi.ListSpeakerEnrollmentJobsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SpeakerEnrollmentJobApi.ListSpeakerEnrollmentJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#ListSpeakerEnrollmentJobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListSpeakerEnrollmentJobsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SpeakerEnrollmentJobApi.ListSpeakerEnrollmentJobsError,
      },
      options,
    );
  }

  /**
   * Start Speaker Enrollment Job
   *
   * @remarks
   * Starts a new batch speaker enrollment job using specified details.
   *
   * @returns Success
   *
   * @throws {@link SpeakerEnrollmentJobApi.StartSpeakerEnrollmentJobError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startSpeakerEnrollmentJob(
    request: SpeakerEnrollmentJobApi.StartSpeakerEnrollmentJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, SpeakerEnrollmentJobApi.StartSpeakerEnrollmentJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#StartSpeakerEnrollmentJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartSpeakerEnrollmentJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: SpeakerEnrollmentJobApi.StartSpeakerEnrollmentJobError,
      },
      options,
    );
  }
}

export namespace SpeakerEnrollmentJobApi {
  export type DescribeSpeakerEnrollmentJobRequestParams = {
    xAmzTarget: XAmzTargetAmazonConnectServiceSpeakerEnrollmentJobApi;
  };

  export class DescribeSpeakerEnrollmentJobError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeSpeakerEnrollmentJobError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListSpeakerEnrollmentJobsRequestParams = {
    xAmzTarget: XAmzTargetListSpeakerEnrollmentJobs;
  };

  export class ListSpeakerEnrollmentJobsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSpeakerEnrollmentJobsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartSpeakerEnrollmentJobRequestParams = {
    xAmzTarget: XAmzTargetStartSpeakerEnrollmentJob;
  };

  export class StartSpeakerEnrollmentJobError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartSpeakerEnrollmentJobError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
