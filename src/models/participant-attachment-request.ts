import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  urlContentDispositionAmazonConnectServiceParticipantApiSchema,
  type UrlContentDispositionAmazonConnectServiceParticipantApi,
} from "./url-content-disposition-amazon-connect-service-participant-api.js";

export type ParticipantAttachmentRequest = {
  /** A unique identifier for the attachment. */
  attachmentId: string;
  /**
   * The expiration time of the URL in ISO timestamp. It's specified in ISO 8601 format:
   * yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.
   */
  urlExpiryInSeconds?: number;
  /**
   * Specifies how a browser handles the file at the pre-signed URL. The following values are valid:
   * INLINE Displays the file in the browser. ATTACHMENT Downloads the file. This is the default
   * behavior.
   */
  urlContentDisposition?: UrlContentDispositionAmazonConnectServiceParticipantApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const participantAttachmentRequestSchema: Schema<ParticipantAttachmentRequest> =
  s.object<ParticipantAttachmentRequest>(
    {
      attachmentId: s.string(),
      urlExpiryInSeconds: s.optional(s.int()),
      urlContentDisposition: s.optional(
        s.lazy(() => urlContentDispositionAmazonConnectServiceParticipantApiSchema),
      ),
      _keysMap: {
        attachmentId: "AttachmentId",
        urlExpiryInSeconds: "UrlExpiryInSeconds",
        urlContentDisposition: "UrlContentDisposition",
      },
    },
    { additionalProperties: s.json() },
  );
