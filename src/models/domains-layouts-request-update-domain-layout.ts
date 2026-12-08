import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { layoutTypeSchema, type LayoutType } from "./layout-type.js";

export type DomainsLayoutsRequestUpdateDomainLayout = {
  /** The description of the layout */
  description?: string;
  /** The display name of the layout */
  displayName?: string;
  /**
   * If set to true for a layout, this layout will be used by default to view data. If set to false,
   * then the layout will not be used by default, but it can be used to view data by explicitly
   * selecting it in the console.
   */
  isDefault?: boolean;
  /** The type of layout that can be used to view data under a Customer Profiles domain. */
  layoutType?: LayoutType;
  /** A customizable layout that can be used to view data under a Customer Profiles domain. */
  layout?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsLayoutsRequestUpdateDomainLayoutSchema: Schema<DomainsLayoutsRequestUpdateDomainLayout> =
  s.object<DomainsLayoutsRequestUpdateDomainLayout>(
    {
      description: s.optional(s.string()),
      displayName: s.optional(s.string()),
      isDefault: s.optional(s.boolean()),
      layoutType: s.optional(s.lazy(() => layoutTypeSchema)),
      layout: s.optional(s.string()),
      _keysMap: {
        description: "Description",
        displayName: "DisplayName",
        isDefault: "IsDefault",
        layoutType: "LayoutType",
        layout: "Layout",
      },
    },
    { additionalProperties: s.json() },
  );
