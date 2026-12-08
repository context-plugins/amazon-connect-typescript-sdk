import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeMatchingModelSchema, type AttributeMatchingModel } from "./attribute-matching-model.js";

export type AttributeTypesSelector = {
  /** Configures the AttributeMatchingModel, you can either choose ONE_TO_ONE or MANY_TO_MANY. */
  attributeMatchingModel: AttributeMatchingModel;
  /**
   * The Address type. You can choose from Address, BusinessAddress, MaillingAddress, and
   * ShippingAddress. You only can use the Address type in the MatchingRule. For example, if you
   * want to match profile based on BusinessAddress.City or MaillingAddress.City, you need to choose
   * the BusinessAddress and the MaillingAddress to represent the Address type and specify the
   * Address.City on the matching rule.
   */
  address?: string[];
  /**
   * The PhoneNumber type. You can choose from PhoneNumber, HomePhoneNumber, and MobilePhoneNumber.
   * You only can use the PhoneNumber type in the MatchingRule. For example, if you want to match a
   * profile based on Phone or HomePhone, you need to choose the Phone and the HomePhone to
   * represent the PhoneNumber type and only specify the PhoneNumber on the matching rule.
   */
  phoneNumber?: string[];
  /**
   * The Email type. You can choose from EmailAddress, BusinessEmailAddress and
   * PersonalEmailAddress. You only can use the EmailAddress type in the MatchingRule. For example,
   * if you want to match profile based on PersonalEmailAddress or BusinessEmailAddress, you need to
   * choose the PersonalEmailAddress and the BusinessEmailAddress to represent the EmailAddress type
   * and only specify the EmailAddress on the matching rule.
   */
  emailAddress?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributeTypesSelectorSchema: Schema<AttributeTypesSelector> = s.object<AttributeTypesSelector>(
  {
    attributeMatchingModel: attributeMatchingModelSchema,
    address: s.optional(s.array(s.string())),
    phoneNumber: s.optional(s.array(s.string())),
    emailAddress: s.optional(s.array(s.string())),
    _keysMap: {
      attributeMatchingModel: "AttributeMatchingModel",
      address: "Address",
      phoneNumber: "PhoneNumber",
      emailAddress: "EmailAddress",
    },
  },
  { additionalProperties: s.json() },
);
