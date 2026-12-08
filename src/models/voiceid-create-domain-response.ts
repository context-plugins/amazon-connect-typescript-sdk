import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainSchema, type Domain } from "./domain.js";

export type VoiceidCreateDomainResponse = {
  domain?: Domain;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const voiceidCreateDomainResponseSchema: Schema<VoiceidCreateDomainResponse> =
  s.object<VoiceidCreateDomainResponse>(
    {
      domain: s.optional(s.lazy(() => domainSchema)),
      _keysMap: {
        domain: "Domain",
      },
    },
    { additionalProperties: s.json() },
  );
