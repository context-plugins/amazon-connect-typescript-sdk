import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { additionalSearchKeySchema, type AdditionalSearchKey } from "./additional-search-key.js";
import {
  logicalOperatorAmazonConnectServiceProfilesApiSchema,
  type LogicalOperatorAmazonConnectServiceProfilesApi,
} from "./logical-operator-amazon-connect-service-profiles-api.js";

export type DomainsProfilesSearchRequest = {
  /**
   * A searchable identifier of a customer profile. The predefined keys you can use to search
   * include: _account, _profileId, _assetId, _caseId, _orderId, _fullName, _phone, _email,
   * _ctrContactId, _marketoLeadId, _salesforceAccountId, _salesforceContactId, _salesforceAssetId,
   * _zendeskUserId, _zendeskExternalId, _zendeskTicketId, _serviceNowSystemId,
   * _serviceNowIncidentId, _segmentUserId, _shopifyCustomerId, _shopifyOrderId.
   */
  keyName: string;
  /** A list of key values. */
  values: string[];
  /**
   * A list of AdditionalSearchKey objects that are each searchable identifiers of a profile. Each
   * AdditionalSearchKey object contains a KeyName and a list of Values associated with that
   * specific key (i.e., a key-value(s) pair). These additional search keys will be used in
   * conjunction with the LogicalOperator and the required KeyName and Values parameters to search
   * for profiles that satisfy the search criteria.
   */
  additionalSearchKeys?: AdditionalSearchKey[];
  /**
   * Relationship between all specified search keys that will be used to search for profiles. This
   * includes the required KeyName and Values parameters as well as any key-value(s) pairs specified
   * in the AdditionalSearchKeys list. This parameter influences which profiles will be returned in
   * the response in the following manner: AND - The response only includes profiles that match all
   * of the search keys. OR - The response includes profiles that match at least one of the search
   * keys. The OR relationship is the default behavior if this parameter is not included in the
   * request.
   */
  logicalOperator?: LogicalOperatorAmazonConnectServiceProfilesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsProfilesSearchRequestSchema: Schema<DomainsProfilesSearchRequest> =
  s.object<DomainsProfilesSearchRequest>(
    {
      keyName: s.string(),
      values: s.array(s.string()),
      additionalSearchKeys: s.optional(s.array(s.lazy(() => additionalSearchKeySchema))),
      logicalOperator: s.optional(s.lazy(() => logicalOperatorAmazonConnectServiceProfilesApiSchema)),
      _keysMap: {
        keyName: "KeyName",
        values: "Values",
        additionalSearchKeys: "AdditionalSearchKeys",
        logicalOperator: "LogicalOperator",
      },
    },
    { additionalProperties: s.json() },
  );
