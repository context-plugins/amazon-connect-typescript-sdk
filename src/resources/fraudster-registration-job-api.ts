import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonConnectServiceFraudsterRegistrationJobApiSchema,
  type XAmzTargetAmazonConnectServiceFraudsterRegistrationJobApi,
} from "../models/xamz-target-amazon-connect-service-fraudster-registration-job-api.js";
import {
  xAmzTargetListFraudsterRegistrationJobsSchema,
  type XAmzTargetListFraudsterRegistrationJobs,
} from "../models/xamz-target-list-fraudster-registration-jobs.js";
import {
  xAmzTargetStartFraudsterRegistrationJobSchema,
  type XAmzTargetStartFraudsterRegistrationJob,
} from "../models/xamz-target-start-fraudster-registration-job.js";
import type { Servers } from "../servers.js";

export class FraudsterRegistrationJobApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Fraudster Registration Job
   *
   * @remarks
   * Describes the specified fraudster registration job.
   *
   * @returns Success
   *
   * @throws {@link FraudsterRegistrationJobApi.DescribeFraudsterRegistrationJobError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFraudsterRegistrationJob(
    request: FraudsterRegistrationJobApi.DescribeFraudsterRegistrationJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, FraudsterRegistrationJobApi.DescribeFraudsterRegistrationJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#DescribeFraudsterRegistrationJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonConnectServiceFraudsterRegistrationJobApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: FraudsterRegistrationJobApi.DescribeFraudsterRegistrationJobError,
      },
      options,
    );
  }

  /**
   * List Fraudster Registration Jobs
   *
   * @remarks
   * Lists all the fraudster registration jobs in the domain with the given JobStatus. If JobStatus
   * is not provided, this lists all fraudster registration jobs in the given domain.
   *
   * @returns Success
   *
   * @throws {@link FraudsterRegistrationJobApi.ListFraudsterRegistrationJobsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listFraudsterRegistrationJobs(
    request: FraudsterRegistrationJobApi.ListFraudsterRegistrationJobsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, FraudsterRegistrationJobApi.ListFraudsterRegistrationJobsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#ListFraudsterRegistrationJobs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListFraudsterRegistrationJobsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: FraudsterRegistrationJobApi.ListFraudsterRegistrationJobsError,
      },
      options,
    );
  }

  /**
   * Start Fraudster Registration Job
   *
   * @remarks
   * Starts a new batch fraudster registration job using provided details.
   *
   * @returns Success
   *
   * @throws {@link FraudsterRegistrationJobApi.StartFraudsterRegistrationJobError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startFraudsterRegistrationJob(
    request: FraudsterRegistrationJobApi.StartFraudsterRegistrationJobRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, FraudsterRegistrationJobApi.StartFraudsterRegistrationJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/#StartFraudsterRegistrationJob"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartFraudsterRegistrationJobSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: FraudsterRegistrationJobApi.StartFraudsterRegistrationJobError,
      },
      options,
    );
  }
}

export namespace FraudsterRegistrationJobApi {
  export type DescribeFraudsterRegistrationJobRequestParams = {
    xAmzTarget: XAmzTargetAmazonConnectServiceFraudsterRegistrationJobApi;
  };

  export class DescribeFraudsterRegistrationJobError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFraudsterRegistrationJobError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListFraudsterRegistrationJobsRequestParams = {
    xAmzTarget: XAmzTargetListFraudsterRegistrationJobs;
  };

  export class ListFraudsterRegistrationJobsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFraudsterRegistrationJobsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartFraudsterRegistrationJobRequestParams = {
    xAmzTarget: XAmzTargetStartFraudsterRegistrationJob;
  };

  export class StartFraudsterRegistrationJobError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartFraudsterRegistrationJobError> = [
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
