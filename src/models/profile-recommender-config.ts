import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { diversityConfigSchema, type DiversityConfig } from "./diversity-config.js";
import { eventsConfigSchema, type EventsConfig } from "./events-config.js";
import { inferenceConfigSchema, type InferenceConfig } from "./inference-config.js";

export type ProfileRecommenderConfig = {
  eventsConfig?: EventsConfig;
  /**
   * How often the recommender should retrain its model with new data. If set to 0, automatic
   * retraining will not be enabled.
   */
  trainingFrequency?: number;
  inferenceConfig?: InferenceConfig;
  /**
   * A map of dataset type to a list of column names to train on. The _webAnalytics and _catalogItem
   * keys are supported. The column names must be a subset of the columns defined in the recommender
   * schema. If not specified, all columns in the schema are used for training. The following
   * columns are always included in training and do not need to be specified: Item.Id,
   * EventTimestamp, and EventType for _webAnalytics; Id for _catalogItem. Mutually exclusive with
   * ExcludedColumns — both cannot be specified in the same request.
   */
  includedColumns?: Record<string, unknown>;
  /**
   * A map of dataset type to a list of column names to exclude from training. The _webAnalytics and
   * _catalogItem keys are supported. The column names must be valid columns defined in the
   * recommender schema. All columns in the schema except the listed columns will be used for
   * training. The following columns are mandatory and cannot be excluded: Item.Id, EventTimestamp,
   * and EventType for _webAnalytics; Id for _catalogItem. Mutually exclusive with IncludedColumns —
   * both cannot be specified in the same request.
   */
  excludedColumns?: Record<string, unknown>;
  diversityConfig?: DiversityConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profileRecommenderConfigSchema: Schema<ProfileRecommenderConfig> =
  s.object<ProfileRecommenderConfig>(
    {
      eventsConfig: s.optional(s.lazy(() => eventsConfigSchema)),
      trainingFrequency: s.optional(s.int()),
      inferenceConfig: s.optional(s.lazy(() => inferenceConfigSchema)),
      includedColumns: s.optional(s.record(s.string(), s.unknown())),
      excludedColumns: s.optional(s.record(s.string(), s.unknown())),
      diversityConfig: s.optional(s.lazy(() => diversityConfigSchema)),
      _keysMap: {
        eventsConfig: "EventsConfig",
        trainingFrequency: "TrainingFrequency",
        inferenceConfig: "InferenceConfig",
        includedColumns: "IncludedColumns",
        excludedColumns: "ExcludedColumns",
        diversityConfig: "DiversityConfig",
      },
    },
    { additionalProperties: s.json() },
  );
