import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { layoutContentSchema, type LayoutContent } from "./layout-content.js";

export type DomainsLayoutsRequestUpdateLayout = {
  /** The name of the layout. It must be unique per domain. */
  name?: string;
  /** Exactly one member is set. */
  content?: LayoutContent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsLayoutsRequestUpdateLayoutSchema: Schema<DomainsLayoutsRequestUpdateLayout> =
  s.object<DomainsLayoutsRequestUpdateLayout>(
    {
      name: s.optional(s.string()),
      content: s.optional(s.lazy(() => layoutContentSchema)),
    },
    { additionalProperties: s.json() },
  );
