import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RoutingProfileReference = {
  /** The identifier of the routing profile. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the routing profile. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingProfileReferenceSchema: Schema<RoutingProfileReference> =
  s.object<RoutingProfileReference>(
    {
      id: s.optional(s.string()),
      arn: s.optional(s.string()),
      _keysMap: {
        id: "Id",
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
