import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type ListCalculatedAttributeDefinitionItem = {
  /** The unique name of the calculated attribute. */
  calculatedAttributeName?: string;
  /** The display name of the calculated attribute. */
  displayName?: string;
  /** The threshold for the calculated attribute. */
  description?: string;
  /** The threshold for the calculated attribute. */
  createdAt?: Date;
  /** The timestamp of when the calculated attribute definition was most recently edited. */
  lastUpdatedAt?: Date;
  /**
   * Whether historical data ingested before the Calculated Attribute was created should be included
   * in calculations.
   */
  useHistoricalData?: boolean;
  /** Status of the Calculated Attribute creation (whether all historical data has been indexed.) */
  status?: Status;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCalculatedAttributeDefinitionItemSchema: Schema<ListCalculatedAttributeDefinitionItem> =
  s.object<ListCalculatedAttributeDefinitionItem>(
    {
      calculatedAttributeName: s.optional(s.string()),
      displayName: s.optional(s.string()),
      description: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      lastUpdatedAt: s.optional(s.dateTime()),
      useHistoricalData: s.optional(s.boolean()),
      status: s.optional(s.lazy(() => statusSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        calculatedAttributeName: "CalculatedAttributeName",
        displayName: "DisplayName",
        description: "Description",
        createdAt: "CreatedAt",
        lastUpdatedAt: "LastUpdatedAt",
        useHistoricalData: "UseHistoricalData",
        status: "Status",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
