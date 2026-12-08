import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  phoneTypeUserPhoneConfigSchema,
  type PhoneTypeUserPhoneConfig,
} from "./phone-type-user-phone-config.js";

export type UserPhoneConfig = {
  /** The phone type. */
  phoneType?: PhoneTypeUserPhoneConfig;
  /** The Auto accept setting. */
  autoAccept?: boolean;
  /**
   * The After Call Work (ACW) timeout setting, in seconds. This parameter has a minimum value of 0
   * and a maximum value of 2,000,000 seconds (24 days). Enter 0 if you don't want to allocate a
   * specific amount of ACW time. It essentially means an indefinite amount of time. When the
   * conversation ends, ACW starts; the agent must choose Close contact to end ACW. When returned by
   * a SearchUsers call, AfterContactWorkTimeLimit is returned in milliseconds.
   */
  afterContactWorkTimeLimit?: number;
  /** The phone number for the user's desk phone. */
  deskPhoneNumber?: string;
  /** The persistent connection setting for the user. */
  persistentConnection?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userPhoneConfigSchema: Schema<UserPhoneConfig> = s.object<UserPhoneConfig>(
  {
    phoneType: s.optional(s.lazy(() => phoneTypeUserPhoneConfigSchema)),
    autoAccept: s.optional(s.boolean()),
    afterContactWorkTimeLimit: s.optional(s.int()),
    deskPhoneNumber: s.optional(s.string()),
    persistentConnection: s.optional(s.boolean()),
    _keysMap: {
      phoneType: "PhoneType",
      autoAccept: "AutoAccept",
      afterContactWorkTimeLimit: "AfterContactWorkTimeLimit",
      deskPhoneNumber: "DeskPhoneNumber",
      persistentConnection: "PersistentConnection",
    },
  },
  { additionalProperties: s.json() },
);
