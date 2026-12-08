import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the custom vocabulary. */
export const StateCreationinprogress = {
  CreationInProgress: "CREATION_IN_PROGRESS",
  Active: "ACTIVE",
  CreationFailed: "CREATION_FAILED",
  DeleteInProgress: "DELETE_IN_PROGRESS",
} as const;
export type StateCreationinprogress =
  | (typeof StateCreationinprogress)[keyof typeof StateCreationinprogress]
  | (string & {});

export const stateCreationinprogressSchema: EnumSchema<StateCreationinprogress> =
  s.enumOf<StateCreationinprogress>(StateCreationinprogress);
