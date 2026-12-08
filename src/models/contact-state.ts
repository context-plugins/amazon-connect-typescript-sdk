import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ContactState = {
  Incoming: "INCOMING",
  Pending: "PENDING",
  Connecting: "CONNECTING",
  Connected: "CONNECTED",
  ConnectedOnhold: "CONNECTED_ONHOLD",
  Missed: "MISSED",
  Error: "ERROR",
  Ended: "ENDED",
  Rejected: "REJECTED",
} as const;
export type ContactState = (typeof ContactState)[keyof typeof ContactState] | (string & {});

export const contactStateSchema: EnumSchema<ContactState> = s.enumOf<ContactState>(ContactState);
