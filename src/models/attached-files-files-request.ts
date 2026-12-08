import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fileUseCaseTypeAmazonConnectServiceOperationsApiSchema,
  type FileUseCaseTypeAmazonConnectServiceOperationsApi,
} from "./file-use-case-type-amazon-connect-service-operations-api.js";

export type AttachedFilesFilesRequest = {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** The use case for the file. Only VOICE_RECORDING is supported. */
  fileUseCaseType: FileUseCaseTypeAmazonConnectServiceOperationsApi;
  /** The S3 URI of the file to be attached. Only S3 source URIs are supported. */
  fileSourceUri: string;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachedFilesFilesRequestSchema: Schema<AttachedFilesFilesRequest> =
  s.object<AttachedFilesFilesRequest>(
    {
      clientToken: s.optional(s.string()),
      fileUseCaseType: fileUseCaseTypeAmazonConnectServiceOperationsApiSchema,
      fileSourceUri: s.string(),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        clientToken: "ClientToken",
        fileUseCaseType: "FileUseCaseType",
        fileSourceUri: "FileSourceUri",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
