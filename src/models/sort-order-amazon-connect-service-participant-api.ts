import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The sort order for the records. Default: DESCENDING. */
export const SortOrderAmazonConnectServiceParticipantApi = {
  Descending: "DESCENDING",
  Ascending: "ASCENDING",
} as const;
export type SortOrderAmazonConnectServiceParticipantApi =
  | (typeof SortOrderAmazonConnectServiceParticipantApi)[keyof typeof SortOrderAmazonConnectServiceParticipantApi]
  | (string & {});

export const sortOrderAmazonConnectServiceParticipantApiSchema: EnumSchema<SortOrderAmazonConnectServiceParticipantApi> =
  s.enumOf<SortOrderAmazonConnectServiceParticipantApi>(SortOrderAmazonConnectServiceParticipantApi);
