import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the queue. */
export const StatusEnabled = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusEnabled = (typeof StatusEnabled)[keyof typeof StatusEnabled] | (string & {});

export const statusEnabledSchema: EnumSchema<StatusEnabled> = s.enumOf<StatusEnabled>(StatusEnabled);
