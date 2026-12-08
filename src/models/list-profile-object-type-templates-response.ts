import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listProfileObjectTypeTemplateItemSchema,
  type ListProfileObjectTypeTemplateItem,
} from "./list-profile-object-type-template-item.js";

export type ListProfileObjectTypeTemplatesResponse = {
  /** The list of ListProfileObjectType template instances. */
  items?: ListProfileObjectTypeTemplateItem[];
  /** The pagination token from the previous ListObjectTypeTemplates API call. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProfileObjectTypeTemplatesResponseSchema: Schema<ListProfileObjectTypeTemplatesResponse> =
  s.object<ListProfileObjectTypeTemplatesResponse>(
    {
      items: s.optional(s.array(s.lazy(() => listProfileObjectTypeTemplateItemSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        items: "Items",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
