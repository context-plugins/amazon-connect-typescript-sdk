import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateLayoutResponse = {
  /** The unique identifier of the layout. */
  layoutId: string;
  /** The Amazon Resource Name (ARN) of the newly created layout. */
  layoutArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLayoutResponseSchema: Schema<CreateLayoutResponse> = s.object<CreateLayoutResponse>(
  {
    layoutId: s.string(),
    layoutArn: s.string(),
  },
  { additionalProperties: s.json() },
);
