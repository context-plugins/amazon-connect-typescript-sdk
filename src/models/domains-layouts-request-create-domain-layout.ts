import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainsLayoutsRequestCreateDomainLayout = {
  /** The description of the layout */
  description: string;
  /** The display name of the layout */
  displayName: string;
  /**
   * If set to true for a layout, this layout will be used by default to view data. If set to false,
   * then the layout will not be used by default, but it can be used to view data by explicitly
   * selecting it in the console.
   */
  isDefault?: boolean;
  /**
   * The type of layout that can be used to view data under a Customer Profiles domain.
   *
   * @default "PROFILE_EXPLORER"
   */
  layoutType?: "PROFILE_EXPLORER";
  /** A customizable layout that can be used to view data under a Customer Profiles domain. */
  layout: string;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsLayoutsRequestCreateDomainLayoutSchema: Schema<DomainsLayoutsRequestCreateDomainLayout> =
  s.object<DomainsLayoutsRequestCreateDomainLayout>(
    {
      description: s.string(),
      displayName: s.string(),
      isDefault: s.optional(s.boolean()),
      layoutType: s.defaulted(s.literal("PROFILE_EXPLORER"), "PROFILE_EXPLORER"),
      layout: s.string(),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        description: "Description",
        displayName: "DisplayName",
        isDefault: "IsDefault",
        layoutType: "LayoutType",
        layout: "Layout",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
