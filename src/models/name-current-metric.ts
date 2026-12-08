import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the metric. */
export const NameCurrentMetric = {
  AgentsOnline: "AGENTS_ONLINE",
  AgentsAvailable: "AGENTS_AVAILABLE",
  AgentsOnCall: "AGENTS_ON_CALL",
  AgentsNonProductive: "AGENTS_NON_PRODUCTIVE",
  AgentsAfterContactWork: "AGENTS_AFTER_CONTACT_WORK",
  AgentsError: "AGENTS_ERROR",
  AgentsStaffed: "AGENTS_STAFFED",
  ContactsInQueue: "CONTACTS_IN_QUEUE",
  OldestContactAge: "OLDEST_CONTACT_AGE",
  ContactsScheduled: "CONTACTS_SCHEDULED",
  AgentsOnContact: "AGENTS_ON_CONTACT",
  SlotsActive: "SLOTS_ACTIVE",
  SlotsAvailable: "SLOTS_AVAILABLE",
  EstimatedWaitTime: "ESTIMATED_WAIT_TIME",
} as const;
export type NameCurrentMetric = (typeof NameCurrentMetric)[keyof typeof NameCurrentMetric] | (string & {});

export const nameCurrentMetricSchema: EnumSchema<NameCurrentMetric> =
  s.enumOf<NameCurrentMetric>(NameCurrentMetric);
