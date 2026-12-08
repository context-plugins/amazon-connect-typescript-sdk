import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contentTypeAmazonConnectServiceRecommenderSchemasApiSchema,
  type ContentTypeAmazonConnectServiceRecommenderSchemasApi,
} from "./content-type-amazon-connect-service-recommender-schemas-api.js";
import {
  featureTypeAmazonConnectServiceRecommenderSchemasApiSchema,
  type FeatureTypeAmazonConnectServiceRecommenderSchemasApi,
} from "./feature-type-amazon-connect-service-recommender-schemas-api.js";

export type RecommenderSchemaField = {
  /** The name of the target field in the dataset, such as Location.City or Attributes.MealTime. */
  targetFieldName: string;
  /**
   * The data type of the column value. Valid values are String and Number. The default value is
   * String.
   */
  contentType?: ContentTypeAmazonConnectServiceRecommenderSchemasApi;
  /** How the column is treated for model training. Valid values are CATEGORICAL and TEXTUAL. */
  featureType?: FeatureTypeAmazonConnectServiceRecommenderSchemasApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommenderSchemaFieldSchema: Schema<RecommenderSchemaField> = s.object<RecommenderSchemaField>(
  {
    targetFieldName: s.string(),
    contentType: s.optional(s.lazy(() => contentTypeAmazonConnectServiceRecommenderSchemasApiSchema)),
    featureType: s.optional(s.lazy(() => featureTypeAmazonConnectServiceRecommenderSchemasApiSchema)),
    _keysMap: {
      targetFieldName: "TargetFieldName",
      contentType: "ContentType",
      featureType: "FeatureType",
    },
  },
  { additionalProperties: s.json() },
);
