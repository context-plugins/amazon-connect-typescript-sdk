import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetDomainResponse = {
  /** The unique identifier of the Cases domain. */
  domainId: string;
  /** The Amazon Resource Name (ARN) for the Cases domain. */
  domainArn: string;
  /** The name of the Cases domain. */
  name: string;
  /** The timestamp when the Cases domain was created. */
  createdTime: Date;
  /** The status of the Cases domain. */
  domainStatus: string;
  /**
   * A map of key-value pairs that represent tags on a resource. Tags are used to organize, track,
   * or control access for this resource.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDomainResponseSchema: Schema<GetDomainResponse> = s.object<GetDomainResponse>(
  {
    domainId: s.string(),
    domainArn: s.string(),
    name: s.string(),
    createdTime: s.dateTime(),
    domainStatus: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
