import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactFlowsVersionRequest = {
  /** The description of the flow version. */
  description?: string;
  /** Indicates the checksum value of the flow content. */
  flowContentSha256?: string;
  /** The identifier of the flow version. */
  contactFlowVersion?: number;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFlowsVersionRequestSchema: Schema<ContactFlowsVersionRequest> =
  s.object<ContactFlowsVersionRequest>(
    {
      description: s.optional(s.string()),
      flowContentSha256: s.optional(s.string()),
      contactFlowVersion: s.optional(s.int()),
      lastModifiedTime: s.optional(s.dateTime()),
      lastModifiedRegion: s.optional(s.string()),
      _keysMap: {
        description: "Description",
        flowContentSha256: "FlowContentSha256",
        contactFlowVersion: "ContactFlowVersion",
        lastModifiedTime: "LastModifiedTime",
        lastModifiedRegion: "LastModifiedRegion",
      },
    },
    { additionalProperties: s.json() },
  );
