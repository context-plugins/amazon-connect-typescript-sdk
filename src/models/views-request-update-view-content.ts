import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusViewSchema, type StatusView } from "./status-view.js";
import { viewInputContentSchema, type ViewInputContent } from "./view-input-content.js";

export type ViewsRequestUpdateViewContent = {
  /**
   * Indicates the view status as either SAVED or PUBLISHED. The PUBLISHED status will initiate
   * validation on the content.
   */
  status: StatusView;
  content: ViewInputContent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const viewsRequestUpdateViewContentSchema: Schema<ViewsRequestUpdateViewContent> =
  s.object<ViewsRequestUpdateViewContent>(
    {
      status: statusViewSchema,
      content: viewInputContentSchema,
      _keysMap: {
        status: "Status",
        content: "Content",
      },
    },
    { additionalProperties: s.json() },
  );
