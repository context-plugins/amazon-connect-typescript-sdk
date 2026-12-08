import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Applies a filter to include profile history records only with the specified ActionType value in
 * the response.
 */
export const ActionTypeDomainsProfilesHistoryRecordsRequest = {
  AddedProfileKey: "ADDED_PROFILE_KEY",
  DeletedProfileKey: "DELETED_PROFILE_KEY",
  Created: "CREATED",
  Updated: "UPDATED",
  Ingested: "INGESTED",
  DeletedByCustomer: "DELETED_BY_CUSTOMER",
  Expired: "EXPIRED",
  Merged: "MERGED",
  DeletedByMerge: "DELETED_BY_MERGE",
} as const;
export type ActionTypeDomainsProfilesHistoryRecordsRequest =
  | (typeof ActionTypeDomainsProfilesHistoryRecordsRequest)[keyof typeof ActionTypeDomainsProfilesHistoryRecordsRequest]
  | (string & {});

export const actionTypeDomainsProfilesHistoryRecordsRequestSchema: EnumSchema<ActionTypeDomainsProfilesHistoryRecordsRequest> =
  s.enumOf<ActionTypeDomainsProfilesHistoryRecordsRequest>(ActionTypeDomainsProfilesHistoryRecordsRequest);
