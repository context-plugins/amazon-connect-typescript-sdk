import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CatalogItem = {
  /** The unique identifier for the catalog item. */
  id?: string;
  /** The display name of the catalog item. */
  name?: string;
  /** The product code or SKU of the catalog item. */
  code?: string;
  /** The type classification of the catalog item. */
  type?: string;
  /** The category to which the catalog item belongs. */
  category?: string;
  /** A detailed description of the catalog item. */
  description?: string;
  /** Supplementary information about the catalog item beyond the basic description. */
  additionalInformation?: string;
  /** The URL link to the item's image. */
  imageLink?: string;
  /** The URL link to the item's detailed page or external resource. */
  link?: string;
  /** The timestamp when the catalog item was created. */
  createdAt?: Date;
  /** The timestamp when the catalog item was last updated. */
  updatedAt?: Date;
  /** The price of the catalog item. */
  price?: string;
  /**
   * Additional attributes or properties associated with the catalog item stored as key-value pairs.
   */
  attributes?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const catalogItemSchema: Schema<CatalogItem> = s.object<CatalogItem>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    code: s.optional(s.string()),
    type: s.optional(s.string()),
    category: s.optional(s.string()),
    description: s.optional(s.string()),
    additionalInformation: s.optional(s.string()),
    imageLink: s.optional(s.string()),
    link: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    price: s.optional(s.string()),
    attributes: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      id: "Id",
      name: "Name",
      code: "Code",
      type: "Type",
      category: "Category",
      description: "Description",
      additionalInformation: "AdditionalInformation",
      imageLink: "ImageLink",
      link: "Link",
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
      price: "Price",
      attributes: "Attributes",
    },
  },
  { additionalProperties: s.json() },
);
