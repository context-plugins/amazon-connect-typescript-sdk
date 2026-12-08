import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RoutingProfilesNameRequest = {
  /** The name of the routing profile. Must not be more than 127 characters. */
  name?: string;
  /** The description of the routing profile. Must not be more than 250 characters. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingProfilesNameRequestSchema: Schema<RoutingProfilesNameRequest> =
  s.object<RoutingProfilesNameRequest>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
