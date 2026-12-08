import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainsRequest = {
  /** The name for your Cases domain. It must be unique for your Amazon Web Services account. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsRequestSchema: Schema<DomainsRequest> = s.object<DomainsRequest>(
  {
    name: s.string(),
  },
  { additionalProperties: s.json() },
);
