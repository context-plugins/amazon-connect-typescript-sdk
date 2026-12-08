import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeDetailsSchema, type AttributeDetails } from "./attribute-details.js";
import { conditionsSchema, type Conditions } from "./conditions.js";
import { filterSchema, type Filter } from "./filter.js";
import { statisticSchema, type Statistic } from "./statistic.js";

export type DomainsCalculatedAttributesRequest = {
  /** The display name of the calculated attribute. */
  displayName?: string;
  /** The description of the calculated attribute. */
  description?: string;
  attributeDetails: AttributeDetails;
  conditions?: Conditions;
  filter?: Filter;
  /** The aggregation operation to perform for the calculated attribute. */
  statistic: Statistic;
  /**
   * Whether historical data ingested before the Calculated Attribute was created should be included
   * in calculations.
   */
  useHistoricalData?: boolean;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsCalculatedAttributesRequestSchema: Schema<DomainsCalculatedAttributesRequest> =
  s.object<DomainsCalculatedAttributesRequest>(
    {
      displayName: s.optional(s.string()),
      description: s.optional(s.string()),
      attributeDetails: attributeDetailsSchema,
      conditions: s.optional(s.lazy(() => conditionsSchema)),
      filter: s.optional(s.lazy(() => filterSchema)),
      statistic: statisticSchema,
      useHistoricalData: s.optional(s.boolean()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        displayName: "DisplayName",
        description: "Description",
        attributeDetails: "AttributeDetails",
        conditions: "Conditions",
        filter: "Filter",
        statistic: "Statistic",
        useHistoricalData: "UseHistoricalData",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
