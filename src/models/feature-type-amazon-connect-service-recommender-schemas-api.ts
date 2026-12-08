import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** How the column is treated for model training. Valid values are CATEGORICAL and TEXTUAL. */
export const FeatureTypeAmazonConnectServiceRecommenderSchemasApi = {
  Textual: "TEXTUAL",
  Categorical: "CATEGORICAL",
} as const;
export type FeatureTypeAmazonConnectServiceRecommenderSchemasApi =
  | (typeof FeatureTypeAmazonConnectServiceRecommenderSchemasApi)[keyof typeof FeatureTypeAmazonConnectServiceRecommenderSchemasApi]
  | (string & {});

export const featureTypeAmazonConnectServiceRecommenderSchemasApiSchema: EnumSchema<FeatureTypeAmazonConnectServiceRecommenderSchemasApi> =
  s.enumOf<FeatureTypeAmazonConnectServiceRecommenderSchemasApi>(
    FeatureTypeAmazonConnectServiceRecommenderSchemasApi,
  );
