import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceSchema, type Source } from "./source.js";

export type V2CampaignsSourceRequest = {
  /** Exactly one member is set. */
  source: Source;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2CampaignsSourceRequestSchema: Schema<V2CampaignsSourceRequest> =
  s.object<V2CampaignsSourceRequest>(
    {
      source: sourceSchema,
    },
    { additionalProperties: s.json() },
  );
