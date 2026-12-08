import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListProfileObjectTypeTemplateItem = {
  /** A unique identifier for the object template. */
  templateId?: string;
  /** The name of the source of the object template. */
  sourceName?: string;
  /** The source of the object template. */
  sourceObject?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProfileObjectTypeTemplateItemSchema: Schema<ListProfileObjectTypeTemplateItem> =
  s.object<ListProfileObjectTypeTemplateItem>(
    {
      templateId: s.optional(s.string()),
      sourceName: s.optional(s.string()),
      sourceObject: s.optional(s.string()),
      _keysMap: {
        templateId: "TemplateId",
        sourceName: "SourceName",
        sourceObject: "SourceObject",
      },
    },
    { additionalProperties: s.json() },
  );
