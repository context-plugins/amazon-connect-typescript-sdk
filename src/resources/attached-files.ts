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
  attachedFilesRequestStartAttachedFileUploadSchema,
  type AttachedFilesRequestStartAttachedFileUpload,
} from "../models/attached-files-request-start-attached-file-upload.js";
import { attachedFilesRequestSchema, type AttachedFilesRequest } from "../models/attached-files-request.js";
import {
  batchGetAttachedFileMetadataResponseSchema,
  type BatchGetAttachedFileMetadataResponse,
} from "../models/batch-get-attached-file-metadata-response.js";
import {
  getAttachedFileResponseSchema,
  type GetAttachedFileResponse,
} from "../models/get-attached-file-response.js";
import {
  internalServiceExceptionSchema,
  type InternalServiceException,
} from "../models/internal-service-exception.js";
import {
  invalidRequestExceptionSchema,
  type InvalidRequestException,
} from "../models/invalid-request-exception.js";
import {
  resourceConflictExceptionSchema,
  type ResourceConflictException,
} from "../models/resource-conflict-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  startAttachedFileUploadResponseSchema,
  type StartAttachedFileUploadResponse,
} from "../models/start-attached-file-upload-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  urlContentDispositionSchema,
  type UrlContentDisposition,
} from "../models/url-content-disposition.js";
import type { Servers } from "../servers.js";

export class AttachedFiles {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Get Attached File Metadata
   *
   * @remarks
   * Allows you to retrieve metadata about multiple attached files on an associated resource. Each
   * attached file provided in the input list must be associated with the input
   * AssociatedResourceArn.
   *
   * @returns Success
   *
   * @throws {@link AttachedFiles.BatchGetAttachedFileMetadataError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchGetAttachedFileMetadata(
    request: AttachedFiles.BatchGetAttachedFileMetadataRequest,
    options?: RequestOptions,
  ): ApiPromise<BatchGetAttachedFileMetadataResponse, AttachedFiles.BatchGetAttachedFileMetadataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/attached-files/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [{ name: "associatedResourceArn", value: request.associatedResourceArn, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => attachedFilesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetAttachedFileMetadataResponseSchema },
        errorFactory: AttachedFiles.BatchGetAttachedFileMetadataError,
      },
      options,
    );
  }

  /**
   * Complete Attached File Upload
   *
   * @remarks
   * Allows you to confirm that the attached file has been uploaded using the pre-signed URL
   * provided in the StartAttachedFileUpload API.
   *
   * @returns Success
   *
   * @throws {@link AttachedFiles.CompleteAttachedFileUploadError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  completeAttachedFileUpload(
    request: AttachedFiles.CompleteAttachedFileUploadRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, AttachedFiles.CompleteAttachedFileUploadError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/attached-files/{InstanceId}/{FileId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "FileId", value: request.fileId, schema: s.string() },
        ],
        query: [{ name: "associatedResourceArn", value: request.associatedResourceArn, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: AttachedFiles.CompleteAttachedFileUploadError,
      },
      options,
    );
  }

  /**
   * Delete Attached File
   *
   * @remarks
   * Deletes an attached file along with the underlying S3 Object. The attached file is permanently
   * deleted if S3 bucket versioning is not enabled.
   *
   * @returns Success
   *
   * @throws {@link AttachedFiles.DeleteAttachedFileError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAttachedFile(
    request: AttachedFiles.DeleteAttachedFileRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, AttachedFiles.DeleteAttachedFileError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/attached-files/{InstanceId}/{FileId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "FileId", value: request.fileId, schema: s.string() },
        ],
        query: [{ name: "associatedResourceArn", value: request.associatedResourceArn, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: AttachedFiles.DeleteAttachedFileError,
      },
      options,
    );
  }

  /**
   * Get Attached File
   *
   * @remarks
   * Provides a pre-signed URL for download of an approved attached file. This API also returns
   * metadata about the attached file. It will only return a downloadURL if the status of the
   * attached file is APPROVED.
   *
   * @returns Success
   *
   * @throws {@link AttachedFiles.GetAttachedFileError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAttachedFile(
    request: AttachedFiles.GetAttachedFileRequest,
    options?: RequestOptions,
  ): ApiPromise<GetAttachedFileResponse, AttachedFiles.GetAttachedFileError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/attached-files/{InstanceId}/{FileId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "FileId", value: request.fileId, schema: s.string() },
        ],
        query: [
          { name: "associatedResourceArn", value: request.associatedResourceArn, schema: s.string() },
          { name: "urlExpiryInSeconds", value: request.urlExpiryInSeconds, schema: s.optional(s.int()) },
          {
            name: "urlContentDisposition",
            value: request.urlContentDisposition,
            schema: s.optional(s.lazy(() => urlContentDispositionSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAttachedFileResponseSchema },
        errorFactory: AttachedFiles.GetAttachedFileError,
      },
      options,
    );
  }

  /**
   * Start Attached File Upload
   *
   * @remarks
   * Provides a pre-signed Amazon S3 URL in response for uploading your content. You may only use
   * this API to upload attachments to a Connect Customer Case, Connect Customer Email, or Connect
   * Customer Task.
   *
   * @returns Success
   *
   * @throws {@link AttachedFiles.StartAttachedFileUploadError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startAttachedFileUpload(
    request: AttachedFiles.StartAttachedFileUploadRequest,
    options?: RequestOptions,
  ): ApiPromise<StartAttachedFileUploadResponse, AttachedFiles.StartAttachedFileUploadError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/attached-files/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [{ name: "associatedResourceArn", value: request.associatedResourceArn, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => attachedFilesRequestStartAttachedFileUploadSchema)),
        },
      },
      {
        success: { kind: "json", schema: startAttachedFileUploadResponseSchema },
        errorFactory: AttachedFiles.StartAttachedFileUploadError,
      },
      options,
    );
  }
}

export namespace AttachedFiles {
  export type BatchGetAttachedFileMetadataRequest = {
    /** The unique identifier of the Connect instance. */
    instanceId: string;
    /**
     * The resource to which the attached file is (being) uploaded to. The supported resources are
     * Cases, Email, and Task. This value must be a valid ARN.
     */
    associatedResourceArn: string;
    body?: AttachedFilesRequest;
  };

  export class BatchGetAttachedFileMetadataError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetAttachedFileMetadataError> = [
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
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type CompleteAttachedFileUploadRequest = {
    /** The unique identifier of the Connect Customer instance. */
    instanceId: string;
    /** The unique identifier of the attached file resource. */
    fileId: string;
    /**
     * The resource to which the attached file is (being) uploaded to. The supported resources are
     * Cases, Email, and Task. This value must be a valid ARN.
     */
    associatedResourceArn: string;
  };

  export class CompleteAttachedFileUploadError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompleteAttachedFileUploadError> = [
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
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeleteAttachedFileRequest = {
    /** The unique identifier of the Connect instance. */
    instanceId: string;
    /** The unique identifier of the attached file resource. */
    fileId: string;
    /**
     * The resource to which the attached file is (being) uploaded to. The supported resources are
     * Cases, Email, and Task. This value must be a valid ARN.
     */
    associatedResourceArn: string;
  };

  export class DeleteAttachedFileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAttachedFileError> = [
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
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type GetAttachedFileRequest = {
    /** The unique identifier of the Connect Customer instance. */
    instanceId: string;
    /** The unique identifier of the attached file resource. */
    fileId: string;
    /**
     * The resource to which the attached file is (being) uploaded to. The supported resources are
     * Cases, Email, and Task. This value must be a valid ARN.
     */
    associatedResourceArn: string;
    /**
     * Optional override for the expiry of the pre-signed S3 URL in seconds. The default value is
     * 300.
     */
    urlExpiryInSeconds?: number;
    /**
     * Specifies how a browser handles the file at the pre-signed URL. The valid values are the
     * following: INLINE Displays the file in the browser. ATTACHMENT Downloads the file. This is
     * the default.
     */
    urlContentDisposition?: UrlContentDisposition;
  };

  export class GetAttachedFileError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAttachedFileError> = [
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
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type StartAttachedFileUploadRequest = {
    /** The unique identifier of the Connect Customer instance. */
    instanceId: string;
    /**
     * The resource to which the attached file is (being) uploaded to. The supported resources are
     * Cases, Email, and Task. This value must be a valid ARN.
     */
    associatedResourceArn: string;
    body?: AttachedFilesRequestStartAttachedFileUpload;
  };

  export class StartAttachedFileUploadError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidRequestException", InvalidRequestException>
      | Declared<"resourceConflictException", ResourceConflictException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartAttachedFileUploadError> = [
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
        kind: "invalidRequestException",
        decode: { kind: "json", schema: invalidRequestExceptionSchema },
      },
      {
        on: 409,
        kind: "resourceConflictException",
        decode: { kind: "json", schema: resourceConflictExceptionSchema },
      },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }
}
