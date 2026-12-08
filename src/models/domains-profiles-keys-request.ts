import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainsProfilesKeysRequest = {
  /** The unique identifier of a customer profile. */
  profileId: string;
  /**
   * A searchable identifier of a customer profile. The predefined keys you can use include:
   * _account, _profileId, _assetId, _caseId, _orderId, _fullName, _phone, _email, _ctrContactId,
   * _marketoLeadId, _salesforceAccountId, _salesforceContactId, _salesforceAssetId, _zendeskUserId,
   * _zendeskExternalId, _zendeskTicketId, _serviceNowSystemId, _serviceNowIncidentId,
   * _segmentUserId, _shopifyCustomerId, _shopifyOrderId.
   */
  keyName: string;
  /** A list of key values. */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsProfilesKeysRequestSchema: Schema<DomainsProfilesKeysRequest> =
  s.object<DomainsProfilesKeysRequest>(
    {
      profileId: s.string(),
      keyName: s.string(),
      values: s.array(s.string()),
      _keysMap: {
        profileId: "ProfileId",
        keyName: "KeyName",
        values: "Values",
      },
    },
    { additionalProperties: s.json() },
  );
