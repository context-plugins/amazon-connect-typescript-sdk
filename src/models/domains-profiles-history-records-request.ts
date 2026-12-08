import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionTypeDomainsProfilesHistoryRecordsRequestSchema,
  type ActionTypeDomainsProfilesHistoryRecordsRequest,
} from "./action-type-domains-profiles-history-records-request.js";

export type DomainsProfilesHistoryRecordsRequest = {
  /** The identifier of the profile to be taken. */
  profileId: string;
  /**
   * Applies a filter to include profile history records only with the specified ObjectTypeName
   * value in the response.
   */
  objectTypeName?: string;
  /**
   * Applies a filter to include profile history records only with the specified ActionType value in
   * the response.
   */
  actionType?: ActionTypeDomainsProfilesHistoryRecordsRequest;
  /**
   * Applies a filter to include profile history records only with the specified PerformedBy value
   * in the response. The PerformedBy value can be the Amazon Resource Name (ARN) of the person or
   * service principal who performed the action.
   */
  performedBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsProfilesHistoryRecordsRequestSchema: Schema<DomainsProfilesHistoryRecordsRequest> =
  s.object<DomainsProfilesHistoryRecordsRequest>(
    {
      profileId: s.string(),
      objectTypeName: s.optional(s.string()),
      actionType: s.optional(s.lazy(() => actionTypeDomainsProfilesHistoryRecordsRequestSchema)),
      performedBy: s.optional(s.string()),
      _keysMap: {
        profileId: "ProfileId",
        objectTypeName: "ObjectTypeName",
        actionType: "ActionType",
        performedBy: "PerformedBy",
      },
    },
    { additionalProperties: s.json() },
  );
