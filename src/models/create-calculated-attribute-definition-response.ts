import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeDetailsSchema, type AttributeDetails } from "./attribute-details.js";
import { conditionsSchema, type Conditions } from "./conditions.js";
import { filterSchema, type Filter } from "./filter.js";
import { readinessSchema, type Readiness } from "./readiness.js";
import { statisticSchema, type Statistic } from "./statistic.js";
import { statusSchema, type Status } from "./status.js";

export type CreateCalculatedAttributeDefinitionResponse = {
  /** The unique name of the calculated attribute. */
  calculatedAttributeName?: string;
  /** The display name of the calculated attribute. */
  displayName?: string;
  /** The description of the calculated attribute. */
  description?: string;
  attributeDetails?: AttributeDetails;
  conditions?: Conditions;
  filter?: Filter;
  /** The aggregation operation to perform for the calculated attribute. */
  statistic?: Statistic;
  /** The timestamp of when the calculated attribute definition was created. */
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
  readiness?: Readiness;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCalculatedAttributeDefinitionResponseSchema: Schema<CreateCalculatedAttributeDefinitionResponse> =
  s.object<CreateCalculatedAttributeDefinitionResponse>(
    {
      calculatedAttributeName: s.optional(s.string()),
      displayName: s.optional(s.string()),
      description: s.optional(s.string()),
      attributeDetails: s.optional(s.lazy(() => attributeDetailsSchema)),
      conditions: s.optional(s.lazy(() => conditionsSchema)),
      filter: s.optional(s.lazy(() => filterSchema)),
      statistic: s.optional(s.lazy(() => statisticSchema)),
      createdAt: s.optional(s.dateTime()),
      lastUpdatedAt: s.optional(s.dateTime()),
      useHistoricalData: s.optional(s.boolean()),
      status: s.optional(s.lazy(() => statusSchema)),
      readiness: s.optional(s.lazy(() => readinessSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        calculatedAttributeName: "CalculatedAttributeName",
        displayName: "DisplayName",
        description: "Description",
        attributeDetails: "AttributeDetails",
        conditions: "Conditions",
        filter: "Filter",
        statistic: "Statistic",
        createdAt: "CreatedAt",
        lastUpdatedAt: "LastUpdatedAt",
        useHistoricalData: "UseHistoricalData",
        status: "Status",
        readiness: "Readiness",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
