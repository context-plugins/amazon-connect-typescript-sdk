import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusViewSchema, type StatusView } from "./status-view.js";
import { typeViewSummarySchema, type TypeViewSummary } from "./type-view-summary.js";

export type ViewSummary = {
  /** The identifier of the view. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the view. */
  arn?: string;
  /** The name of the view. */
  name?: string;
  /** The type of the view. */
  type?: TypeViewSummary;
  /**
   * Indicates the view status as either SAVED or PUBLISHED. The PUBLISHED status will initiate
   * validation on the content.
   */
  status?: StatusView;
  /** The description of the view. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const viewSummarySchema: Schema<ViewSummary> = s.object<ViewSummary>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeViewSummarySchema)),
    status: s.optional(s.lazy(() => statusViewSchema)),
    description: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      arn: "Arn",
      name: "Name",
      type: "Type",
      status: "Status",
      description: "Description",
    },
  },
  { additionalProperties: s.json() },
);
