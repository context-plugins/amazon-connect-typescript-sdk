import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { viewSchema, type View } from "./view.js";

export type DescribeViewResponse = {
  view?: View;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeViewResponseSchema: Schema<DescribeViewResponse> = s.object<DescribeViewResponse>(
  {
    view: s.optional(s.lazy(() => viewSchema)),
    _keysMap: {
      view: "View",
    },
  },
  { additionalProperties: s.json() },
);
