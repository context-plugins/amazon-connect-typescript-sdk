import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Relationship between all specified search keys that will be used to search for profiles. This
 * includes the required KeyName and Values parameters as well as any key-value(s) pairs specified
 * in the AdditionalSearchKeys list. This parameter influences which profiles will be returned in
 * the response in the following manner: AND - The response only includes profiles that match all of
 * the search keys. OR - The response includes profiles that match at least one of the search keys.
 * The OR relationship is the default behavior if this parameter is not included in the request.
 */
export const LogicalOperatorAmazonConnectServiceProfilesApi = {
  And: "AND",
  Or: "OR",
} as const;
export type LogicalOperatorAmazonConnectServiceProfilesApi =
  | (typeof LogicalOperatorAmazonConnectServiceProfilesApi)[keyof typeof LogicalOperatorAmazonConnectServiceProfilesApi]
  | (string & {});

export const logicalOperatorAmazonConnectServiceProfilesApiSchema: EnumSchema<LogicalOperatorAmazonConnectServiceProfilesApi> =
  s.enumOf<LogicalOperatorAmazonConnectServiceProfilesApi>(LogicalOperatorAmazonConnectServiceProfilesApi);
