import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { layoutContentSchema, type LayoutContent } from "./layout-content.js";

export type DomainsLayoutsRequest = {
  /** The name of the layout. It must be unique for the Cases domain. */
  name: string;
  /** Exactly one member is set. */
  content: LayoutContent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsLayoutsRequestSchema: Schema<DomainsLayoutsRequest> = s.object<DomainsLayoutsRequest>(
  {
    name: s.string(),
    content: layoutContentSchema,
  },
  { additionalProperties: s.json() },
);
