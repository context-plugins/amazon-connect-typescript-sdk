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
  domainsIdentityResolutionJobsAutoMergingPreviewRequestSchema,
  type DomainsIdentityResolutionJobsAutoMergingPreviewRequest,
} from "../models/domains-identity-resolution-jobs-auto-merging-preview-request.js";
import {
  getAutoMergingPreviewResponseSchema,
  type GetAutoMergingPreviewResponse,
} from "../models/get-auto-merging-preview-response.js";
import {
  getIdentityResolutionJobResponseSchema,
  type GetIdentityResolutionJobResponse,
} from "../models/get-identity-resolution-job-response.js";
import {
  listIdentityResolutionJobsResponseSchema,
  type ListIdentityResolutionJobsResponse,
} from "../models/list-identity-resolution-jobs-response.js";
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

export class IdentityResolutionJobs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Auto Merging Preview
   *
   * @remarks
   * Tests the auto-merging settings of your Identity Resolution Job without merging your data. It
   * randomly selects a sample of matching groups from the existing matching results, and applies
   * the automerging settings that you provided. You can then view the number of profiles in the
   * sample, the number of matches, and the number of profiles identified to be merged. This enables
   * you to evaluate the accuracy of the attributes in your matching list. You can't view which
   * profiles are matched and would be merged. We strongly recommend you use this API to do a dry
   * run of the automerging process before running the Identity Resolution Job. Include at least two
   * matching attributes. If your matching list includes too few attributes (such as only FirstName
   * or only LastName), there may be a large number of matches. This increases the chances of
   * erroneous merges.
   *
   * @returns Success
   *
   * @throws {@link IdentityResolutionJobs.GetAutoMergingPreviewError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAutoMergingPreview(
    request: IdentityResolutionJobs.GetAutoMergingPreviewRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAutoMergingPreviewResponse, IdentityResolutionJobs.GetAutoMergingPreviewError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.secondary(
          "/domains/{DomainName}/identity-resolution-jobs/auto-merging-preview",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => domainsIdentityResolutionJobsAutoMergingPreviewRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getAutoMergingPreviewResponseSchema },
        errorFactory: IdentityResolutionJobs.GetAutoMergingPreviewError,
      },
      options,
    );
  }

  /**
   * Get Identity Resolution Job
   *
   * @remarks
   * Returns information about an Identity Resolution Job in a specific domain. Identity Resolution
   * Jobs are set up using the Amazon Connect admin console. For more information, see Use Identity
   * Resolution to consolidate similar profiles.
   *
   * @returns Success
   *
   * @throws {@link IdentityResolutionJobs.GetIdentityResolutionJobError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getIdentityResolutionJob(
    request: IdentityResolutionJobs.GetIdentityResolutionJobRequest,
    options?: RequestOptions,
  ): ApiPromise<GetIdentityResolutionJobResponse, IdentityResolutionJobs.GetIdentityResolutionJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/identity-resolution-jobs/{JobId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DomainName", value: request.domainName, schema: s.string() },
          { name: "JobId", value: request.jobId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getIdentityResolutionJobResponseSchema },
        errorFactory: IdentityResolutionJobs.GetIdentityResolutionJobError,
      },
      options,
    );
  }

  /**
   * List Identity Resolution Jobs
   *
   * @remarks
   * Lists all of the Identity Resolution Jobs in your domain. The response sorts the list by
   * JobStartTime.
   *
   * @returns Success
   *
   * @throws {@link IdentityResolutionJobs.ListIdentityResolutionJobsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listIdentityResolutionJobs(
    request: IdentityResolutionJobs.ListIdentityResolutionJobsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListIdentityResolutionJobsResponse, IdentityResolutionJobs.ListIdentityResolutionJobsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.secondary("/domains/{DomainName}/identity-resolution-jobs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DomainName", value: request.domainName, schema: s.string() }],
        query: [
          { name: "next-token", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "max-results", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listIdentityResolutionJobsResponseSchema },
        errorFactory: IdentityResolutionJobs.ListIdentityResolutionJobsError,
      },
      options,
    );
  }
}

export namespace IdentityResolutionJobs {
  export type GetAutoMergingPreviewRequest = {
    /** The unique name of the domain. */
    domainName: string;
    body?: DomainsIdentityResolutionJobsAutoMergingPreviewRequest;
  };

  export class GetAutoMergingPreviewError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAutoMergingPreviewError> = [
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

  export type GetIdentityResolutionJobRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /** The unique identifier of the Identity Resolution Job. */
    jobId: string;
  };

  export class GetIdentityResolutionJobError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIdentityResolutionJobError> = [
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

  export type ListIdentityResolutionJobsRequest = {
    /** The unique name of the domain. */
    domainName: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response in the
     * next request to retrieve the next set of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. */
    maxResults?: number;
  };

  export class ListIdentityResolutionJobsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"profileInternalServerException", ProfileInternalServerException>
      | Declared<"profileResourceNotFoundException", ProfileResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIdentityResolutionJobsError> = [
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
