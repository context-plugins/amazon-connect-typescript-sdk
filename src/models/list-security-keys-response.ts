import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { securityKeySchema, type SecurityKey } from "./security-key.js";

export type ListSecurityKeysResponse = {
  /** The security keys. */
  securityKeys?: SecurityKey[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSecurityKeysResponseSchema: Schema<ListSecurityKeysResponse> =
  s.object<ListSecurityKeysResponse>(
    {
      securityKeys: s.optional(s.array(s.lazy(() => securityKeySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        securityKeys: "SecurityKeys",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
