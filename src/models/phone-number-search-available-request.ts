import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { phoneNumberCountryCodeSchema, type PhoneNumberCountryCode } from "./phone-number-country-code.js";
import { phoneNumberTypeSchema, type PhoneNumberType } from "./phone-number-type.js";

export type PhoneNumberSearchAvailableRequest = {
  /**
   * The Amazon Resource Name (ARN) for Connect Customer instances or traffic distribution groups
   * that phone number inbound traffic is routed through. You must enter InstanceId or TargetArn.
   */
  targetArn?: string;
  /**
   * The identifier of the Connect Customer instance that phone numbers are claimed to. You can find
   * the instance ID in the Amazon Resource Name (ARN) of the instance. You must enter InstanceId or
   * TargetArn.
   */
  instanceId?: string;
  /** The ISO country code. */
  phoneNumberCountryCode: PhoneNumberCountryCode;
  /** The type of phone number. */
  phoneNumberType: PhoneNumberType;
  /** The prefix of the phone number. If provided, it must contain + as part of the country code. */
  phoneNumberPrefix?: string;
  /** The maximum number of results to return per page. */
  maxResults?: number;
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const phoneNumberSearchAvailableRequestSchema: Schema<PhoneNumberSearchAvailableRequest> =
  s.object<PhoneNumberSearchAvailableRequest>(
    {
      targetArn: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      phoneNumberCountryCode: phoneNumberCountryCodeSchema,
      phoneNumberType: phoneNumberTypeSchema,
      phoneNumberPrefix: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        targetArn: "TargetArn",
        instanceId: "InstanceId",
        phoneNumberCountryCode: "PhoneNumberCountryCode",
        phoneNumberType: "PhoneNumberType",
        phoneNumberPrefix: "PhoneNumberPrefix",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
