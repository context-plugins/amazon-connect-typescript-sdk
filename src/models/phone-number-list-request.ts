import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  phoneNumberCountryCodePhoneNumberListRequestSchema,
  type PhoneNumberCountryCodePhoneNumberListRequest,
} from "./phone-number-country-code-phone-number-list-request.js";
import {
  phoneNumberTypePhoneNumberListRequestSchema,
  type PhoneNumberTypePhoneNumberListRequest,
} from "./phone-number-type-phone-number-list-request.js";

export type PhoneNumberListRequest = {
  /**
   * The Amazon Resource Name (ARN) for Connect Customer instances or traffic distribution groups
   * that phone number inbound traffic is routed through. If both TargetArn and InstanceId input are
   * not provided, this API lists numbers claimed to all the Connect Customer instances belonging to
   * your account in the same Amazon Web Services Region as the request.
   */
  targetArn?: string;
  /**
   * The identifier of the Connect Customer instance that phone numbers are claimed to. You can find
   * the instance ID in the Amazon Resource Name (ARN) of the instance. If both TargetArn and
   * InstanceId are not provided, this API lists numbers claimed to all the Connect Customer
   * instances belonging to your account in the same Amazon Web Services Region as the request.
   */
  instanceId?: string;
  /** The maximum number of results to return per page. */
  maxResults?: number;
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /** The ISO country code. */
  phoneNumberCountryCodes?: PhoneNumberCountryCodePhoneNumberListRequest[];
  /** The type of phone number. */
  phoneNumberTypes?: PhoneNumberTypePhoneNumberListRequest[];
  /** The prefix of the phone number. If provided, it must contain + as part of the country code. */
  phoneNumberPrefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const phoneNumberListRequestSchema: Schema<PhoneNumberListRequest> = s.object<PhoneNumberListRequest>(
  {
    targetArn: s.optional(s.string()),
    instanceId: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    phoneNumberCountryCodes: s.optional(
      s.array(s.lazy(() => phoneNumberCountryCodePhoneNumberListRequestSchema)),
    ),
    phoneNumberTypes: s.optional(s.array(s.lazy(() => phoneNumberTypePhoneNumberListRequestSchema))),
    phoneNumberPrefix: s.optional(s.string()),
    _keysMap: {
      targetArn: "TargetArn",
      instanceId: "InstanceId",
      maxResults: "MaxResults",
      nextToken: "NextToken",
      phoneNumberCountryCodes: "PhoneNumberCountryCodes",
      phoneNumberTypes: "PhoneNumberTypes",
      phoneNumberPrefix: "PhoneNumberPrefix",
    },
  },
  { additionalProperties: s.json() },
);
