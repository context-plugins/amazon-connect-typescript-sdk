import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { basicLayoutSchema, type BasicLayout } from "./basic-layout.js";

/** Exactly one member is set. */
export type LayoutContent = {
  basic?: BasicLayout;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const layoutContentSchema: Schema<LayoutContent> = s.object<LayoutContent>(
  {
    basic: s.optional(s.lazy(() => basicLayoutSchema)),
  },
  { additionalProperties: s.json() },
);
