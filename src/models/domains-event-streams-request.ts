import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainsEventStreamsRequest = {
  /**
   * The StreamARN of the destination to deliver profile events to. For example,
   * arn:aws:kinesis:region:account-id:stream/stream-name
   */
  uri: string;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsEventStreamsRequestSchema: Schema<DomainsEventStreamsRequest> =
  s.object<DomainsEventStreamsRequest>(
    {
      uri: s.string(),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        uri: "Uri",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
