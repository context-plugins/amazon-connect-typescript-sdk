import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { layoutTypeSchema, type LayoutType } from "./layout-type.js";

export type UpdateDomainLayoutResponse = {
  /** The unique name of the layout. */
  layoutDefinitionName?: string;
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
  /** The version used to create layout. */
  version?: string;
  /** The timestamp of when the layout was created. */
  createdAt?: Date;
  /** The timestamp of when the layout was most recently updated. */
  lastUpdatedAt?: Date;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDomainLayoutResponseSchema: Schema<UpdateDomainLayoutResponse> =
  s.object<UpdateDomainLayoutResponse>(
    {
      layoutDefinitionName: s.optional(s.string()),
      description: s.optional(s.string()),
      displayName: s.optional(s.string()),
      isDefault: s.optional(s.boolean()),
      layoutType: s.optional(s.lazy(() => layoutTypeSchema)),
      layout: s.optional(s.string()),
      version: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      lastUpdatedAt: s.optional(s.dateTime()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        layoutDefinitionName: "LayoutDefinitionName",
        description: "Description",
        displayName: "DisplayName",
        isDefault: "IsDefault",
        layoutType: "LayoutType",
        layout: "Layout",
        version: "Version",
        createdAt: "CreatedAt",
        lastUpdatedAt: "LastUpdatedAt",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
