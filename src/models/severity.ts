import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The severity of the finding. Valid values: WARNING, ERROR. */
export const Severity = {
  Warning: "WARNING",
  Error: "ERROR",
} as const;
export type Severity = (typeof Severity)[keyof typeof Severity] | (string & {});

export const severitySchema: EnumSchema<Severity> = s.enumOf<Severity>(Severity);
