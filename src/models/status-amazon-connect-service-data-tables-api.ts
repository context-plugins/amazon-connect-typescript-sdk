import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the data table. One of PUBLISHED or SAVED. */
export const StatusAmazonConnectServiceDataTablesApi = {
  Published: "PUBLISHED",
} as const;
export type StatusAmazonConnectServiceDataTablesApi =
  | (typeof StatusAmazonConnectServiceDataTablesApi)[keyof typeof StatusAmazonConnectServiceDataTablesApi]
  | (string & {});

export const statusAmazonConnectServiceDataTablesApiSchema: EnumSchema<StatusAmazonConnectServiceDataTablesApi> =
  s.enumOf<StatusAmazonConnectServiceDataTablesApi>(StatusAmazonConnectServiceDataTablesApi);
