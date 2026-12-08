import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LayoutSummary = {
  /** The unique identifier for of the layout. */
  layoutId: string;
  /** The Amazon Resource Name (ARN) of the layout. */
  layoutArn: string;
  /** The name of the layout. */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const layoutSummarySchema: Schema<LayoutSummary> = s.object<LayoutSummary>(
  {
    layoutId: s.string(),
    layoutArn: s.string(),
    name: s.string(),
  },
  { additionalProperties: s.json() },
);
