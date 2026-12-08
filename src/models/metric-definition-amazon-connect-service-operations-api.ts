import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  availableFilterAmazonConnectServiceOperationsApiSchema,
  type AvailableFilterAmazonConnectServiceOperationsApi,
} from "./available-filter-amazon-connect-service-operations-api.js";
import { createdByInfoSchema, type CreatedByInfo } from "./created-by-info.js";
import { creationMethodSchema, type CreationMethod } from "./creation-method.js";
import { metricCalculationSchema, type MetricCalculation } from "./metric-calculation.js";
import { positiveTrendIndicatorSchema, type PositiveTrendIndicator } from "./positive-trend-indicator.js";
import { statusMetricDefinitionSchema, type StatusMetricDefinition } from "./status-metric-definition.js";
import { typeMetricDefinitionSchema, type TypeMetricDefinition } from "./type-metric-definition.js";
import { unitIntegerSchema, type UnitInteger } from "./unit-integer.js";

export type MetricDefinitionAmazonConnectServiceOperationsApi = {
  /** The Amazon Resource Name (ARN) of the metric. May be qualified with $SAVED or $LATEST. */
  arn: string;
  /** The identifier of the metric. */
  id: string;
  /** The name of the metric. */
  name: string;
  /** The description of the metric. */
  description?: string;
  metricCalculation?: MetricCalculation;
  /**
   * The method used to create the metric. Valid values: SERVICE_LEVEL_BUILDER (created with the
   * guided service-level experience) | METRIC_BUILDER (created with the free-form metric builder).
   */
  creationMethod?: CreationMethod;
  /** The publish status of the metric. Valid values: PUBLISHED | SAVED. */
  status?: StatusMetricDefinition;
  /** The type of the metric. Valid values: AWS_MANAGED | CUSTOMER_MANAGED. */
  type: TypeMetricDefinition;
  /** The display unit for the metric's data. */
  unit: UnitInteger;
  /**
   * How an increase in the metric value should be interpreted. Valid values: POSITIVE, NEUTRAL,
   * NEGATIVE.
   */
  positiveTrendIndicator?: PositiveTrendIndicator;
  /** The groupings available for this metric. */
  groupings: string[];
  /** The filters applied to the metric. */
  filters: AvailableFilterAmazonConnectServiceOperationsApi[];
  /** The earliest time that can be queried for this metric. */
  effectiveTime?: Date;
  /** The minimum interval, in seconds, between data refreshes for this metric. */
  refreshRate?: number;
  /** The category of the metric. */
  category: string;
  /** The stat aggregations available for this metric. */
  supportedStats?: string[];
  /** The default stat aggregation for the metric. */
  defaultStat?: string;
  /**
   * Specifies whether the metric can be used inside aggregating statistical functions (SUM, AVG,
   * etc.) in custom metric calculations.
   */
  supportsPreaggregateCalculation: boolean;
  /** Specifies whether the metric can be used as a component of custom metrics. */
  supportsCustomCalculation: boolean;
  /** The primary event source for the metric data. */
  primaryEventSource?: string;
  /** The timestamp type that determines where the metric appears on a time series. */
  primaryEventSourceEffectiveTimestampType?: string;
  /** The timestamp of when the metric was created. */
  createdTime?: Date;
  /** Exactly one member is set. */
  createdUser?: CreatedByInfo;
  /** The region where the metric was last modified. */
  lastModifiedRegion?: string;
  /** The timestamp of when the metric was last modified. */
  lastModifiedTime?: Date;
  /** Exactly one member is set. */
  lastModifiedUser?: CreatedByInfo;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricDefinitionAmazonConnectServiceOperationsApiSchema: Schema<MetricDefinitionAmazonConnectServiceOperationsApi> =
  s.object<MetricDefinitionAmazonConnectServiceOperationsApi>(
    {
      arn: s.string(),
      id: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      metricCalculation: s.optional(s.lazy(() => metricCalculationSchema)),
      creationMethod: s.optional(s.lazy(() => creationMethodSchema)),
      status: s.optional(s.lazy(() => statusMetricDefinitionSchema)),
      type: typeMetricDefinitionSchema,
      unit: unitIntegerSchema,
      positiveTrendIndicator: s.optional(s.lazy(() => positiveTrendIndicatorSchema)),
      groupings: s.array(s.string()),
      filters: s.array(s.lazy(() => availableFilterAmazonConnectServiceOperationsApiSchema)),
      effectiveTime: s.optional(s.dateTime()),
      refreshRate: s.optional(s.int()),
      category: s.string(),
      supportedStats: s.optional(s.array(s.string())),
      defaultStat: s.optional(s.string()),
      supportsPreaggregateCalculation: s.boolean(),
      supportsCustomCalculation: s.boolean(),
      primaryEventSource: s.optional(s.string()),
      primaryEventSourceEffectiveTimestampType: s.optional(s.string()),
      createdTime: s.optional(s.dateTime()),
      createdUser: s.optional(s.lazy(() => createdByInfoSchema)),
      lastModifiedRegion: s.optional(s.string()),
      lastModifiedTime: s.optional(s.dateTime()),
      lastModifiedUser: s.optional(s.lazy(() => createdByInfoSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        arn: "Arn",
        id: "Id",
        name: "Name",
        description: "Description",
        metricCalculation: "MetricCalculation",
        creationMethod: "CreationMethod",
        status: "Status",
        type: "Type",
        unit: "Unit",
        positiveTrendIndicator: "PositiveTrendIndicator",
        groupings: "Groupings",
        filters: "Filters",
        effectiveTime: "EffectiveTime",
        refreshRate: "RefreshRate",
        category: "Category",
        supportedStats: "SupportedStats",
        defaultStat: "DefaultStat",
        supportsPreaggregateCalculation: "SupportsPreaggregateCalculation",
        supportsCustomCalculation: "SupportsCustomCalculation",
        primaryEventSource: "PrimaryEventSource",
        primaryEventSourceEffectiveTimestampType: "PrimaryEventSourceEffectiveTimestampType",
        createdTime: "CreatedTime",
        createdUser: "CreatedUser",
        lastModifiedRegion: "LastModifiedRegion",
        lastModifiedTime: "LastModifiedTime",
        lastModifiedUser: "LastModifiedUser",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
