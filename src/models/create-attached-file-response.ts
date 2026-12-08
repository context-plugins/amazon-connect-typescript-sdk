import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fileStatusAmazonConnectServiceOperationsApiSchema,
  type FileStatusAmazonConnectServiceOperationsApi,
} from "./file-status-amazon-connect-service-operations-api.js";

export type CreateAttachedFileResponse = {
  /** The unique identifier of the attached file resource (ARN). */
  fileArn?: string;
  /** The unique identifier of the attached file resource. */
  fileId?: string;
  /**
   * The time of Creation of the file resource as an ISO timestamp. It's specified in ISO 8601
   * format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2024-05-03T02:41:28.172Z.
   */
  creationTime?: string;
  /**
   * The current status of the attached file. Valid values: PROCESSING | APPROVED | REJECTED |
   * FAILED.
   */
  fileStatus?: FileStatusAmazonConnectServiceOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAttachedFileResponseSchema: Schema<CreateAttachedFileResponse> =
  s.object<CreateAttachedFileResponse>(
    {
      fileArn: s.optional(s.string()),
      fileId: s.optional(s.string()),
      creationTime: s.optional(s.string()),
      fileStatus: s.optional(s.lazy(() => fileStatusAmazonConnectServiceOperationsApiSchema)),
      _keysMap: {
        fileArn: "FileArn",
        fileId: "FileId",
        creationTime: "CreationTime",
        fileStatus: "FileStatus",
      },
    },
    { additionalProperties: s.json() },
  );
