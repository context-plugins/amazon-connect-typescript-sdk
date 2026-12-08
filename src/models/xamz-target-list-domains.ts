import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListDomains = {
  VoiceIdListDomains: "VoiceID.ListDomains",
} as const;
export type XAmzTargetListDomains =
  | (typeof XAmzTargetListDomains)[keyof typeof XAmzTargetListDomains]
  | (string & {});

export const xAmzTargetListDomainsSchema: EnumSchema<XAmzTargetListDomains> =
  s.enumOf<XAmzTargetListDomains>(XAmzTargetListDomains);
