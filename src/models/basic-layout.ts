import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { layoutSectionsSchema, type LayoutSections } from "./layout-sections.js";

export type BasicLayout = {
  topPanel?: LayoutSections;
  moreInfo?: LayoutSections;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const basicLayoutSchema: Schema<BasicLayout> = s.object<BasicLayout>(
  {
    topPanel: s.optional(s.lazy(() => layoutSectionsSchema)),
    moreInfo: s.optional(s.lazy(() => layoutSectionsSchema)),
  },
  { additionalProperties: s.json() },
);
