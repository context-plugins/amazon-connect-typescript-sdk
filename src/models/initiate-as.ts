import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Initial state of the contact when it's created. Only TASK channel contacts can be initiated with
 * COMPLETED state.
 */
export const InitiateAs = {
  ConnectedToUser: "CONNECTED_TO_USER",
  Completed: "COMPLETED",
} as const;
export type InitiateAs = (typeof InitiateAs)[keyof typeof InitiateAs] | (string & {});

export const initiateAsSchema: EnumSchema<InitiateAs> = s.enumOf<InitiateAs>(InitiateAs);
