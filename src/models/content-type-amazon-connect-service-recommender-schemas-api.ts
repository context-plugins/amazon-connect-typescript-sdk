import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The data type of the column value. Valid values are String and Number. The default value is
 * String.
 */
export const ContentTypeAmazonConnectServiceRecommenderSchemasApi = {
  String: "STRING",
  Number: "NUMBER",
} as const;
export type ContentTypeAmazonConnectServiceRecommenderSchemasApi =
  | (typeof ContentTypeAmazonConnectServiceRecommenderSchemasApi)[keyof typeof ContentTypeAmazonConnectServiceRecommenderSchemasApi]
  | (string & {});

export const contentTypeAmazonConnectServiceRecommenderSchemasApiSchema: EnumSchema<ContentTypeAmazonConnectServiceRecommenderSchemasApi> =
  s.enumOf<ContentTypeAmazonConnectServiceRecommenderSchemasApi>(
    ContentTypeAmazonConnectServiceRecommenderSchemasApi,
  );
