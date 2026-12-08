import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sectionSchema, type Section } from "./section.js";

export type LayoutSections = {
  sections?: Section[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const layoutSectionsSchema: Schema<LayoutSections> = s.object<LayoutSections>(
  {
    sections: s.optional(s.array(s.lazy(() => sectionSchema))),
  },
  { additionalProperties: s.json() },
);
