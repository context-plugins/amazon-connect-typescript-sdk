import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies how a browser handles the file at the pre-signed URL. The following values are valid:
 * INLINE Displays the file in the browser. ATTACHMENT Downloads the file. This is the default
 * behavior.
 */
export const UrlContentDispositionAmazonConnectServiceParticipantApi = {
  Inline: "INLINE",
  Attachment: "ATTACHMENT",
} as const;
export type UrlContentDispositionAmazonConnectServiceParticipantApi =
  | (typeof UrlContentDispositionAmazonConnectServiceParticipantApi)[keyof typeof UrlContentDispositionAmazonConnectServiceParticipantApi]
  | (string & {});

export const urlContentDispositionAmazonConnectServiceParticipantApiSchema: EnumSchema<UrlContentDispositionAmazonConnectServiceParticipantApi> =
  s.enumOf<UrlContentDispositionAmazonConnectServiceParticipantApi>(
    UrlContentDispositionAmazonConnectServiceParticipantApi,
  );
