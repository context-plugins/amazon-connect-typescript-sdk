import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactFlowAttributeFilterSchema,
  type ContactFlowAttributeFilter,
} from "./contact-flow-attribute-filter.js";
import { controlPlaneTagFilterSchema, type ControlPlaneTagFilter } from "./control-plane-tag-filter.js";

export type ContactFlowSearchFilter = {
  tagFilter?: ControlPlaneTagFilter;
  flowAttributeFilter?: ContactFlowAttributeFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFlowSearchFilterSchema: Schema<ContactFlowSearchFilter> =
  s.object<ContactFlowSearchFilter>(
    {
      tagFilter: s.optional(s.lazy(() => controlPlaneTagFilterSchema)),
      flowAttributeFilter: s.optional(s.lazy(() => contactFlowAttributeFilterSchema)),
      _keysMap: {
        tagFilter: "TagFilter",
        flowAttributeFilter: "FlowAttributeFilter",
      },
    },
    { additionalProperties: s.json() },
  );
