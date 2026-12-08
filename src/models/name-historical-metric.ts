import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the metric. Following is a list of each supported metric mapped to the UI name,
 * linked to a detailed description in the Connect Customer Administrator Guide. ABANDON_TIME Unit:
 * SECONDS Statistic: AVG UI name: Average queue abandon time AFTER_CONTACT_WORK_TIME Unit: SECONDS
 * Statistic: AVG UI name: After contact work time API_CONTACTS_HANDLED Unit: COUNT Statistic: SUM
 * UI name: API contacts handled AVG_HOLD_TIME Unit: SECONDS Statistic: AVG UI name: Average
 * customer hold time CALLBACK_CONTACTS_HANDLED Unit: COUNT Statistic: SUM UI name: Callback
 * contacts handled CONTACTS_ABANDONED Un
 */
export const NameHistoricalMetric = {
  ContactsQueued: "CONTACTS_QUEUED",
  ContactsHandled: "CONTACTS_HANDLED",
  ContactsAbandoned: "CONTACTS_ABANDONED",
  ContactsConsulted: "CONTACTS_CONSULTED",
  ContactsAgentHungUpFirst: "CONTACTS_AGENT_HUNG_UP_FIRST",
  ContactsHandledIncoming: "CONTACTS_HANDLED_INCOMING",
  ContactsHandledOutbound: "CONTACTS_HANDLED_OUTBOUND",
  ContactsHoldAbandons: "CONTACTS_HOLD_ABANDONS",
  ContactsTransferredIn: "CONTACTS_TRANSFERRED_IN",
  ContactsTransferredOut: "CONTACTS_TRANSFERRED_OUT",
  ContactsTransferredInFromQueue: "CONTACTS_TRANSFERRED_IN_FROM_QUEUE",
  ContactsTransferredOutFromQueue: "CONTACTS_TRANSFERRED_OUT_FROM_QUEUE",
  ContactsMissed: "CONTACTS_MISSED",
  CallbackContactsHandled: "CALLBACK_CONTACTS_HANDLED",
  ApiContactsHandled: "API_CONTACTS_HANDLED",
  Occupancy: "OCCUPANCY",
  HandleTime: "HANDLE_TIME",
  AfterContactWorkTime: "AFTER_CONTACT_WORK_TIME",
  QueuedTime: "QUEUED_TIME",
  AbandonTime: "ABANDON_TIME",
  QueueAnswerTime: "QUEUE_ANSWER_TIME",
  HoldTime: "HOLD_TIME",
  InteractionTime: "INTERACTION_TIME",
  InteractionAndHoldTime: "INTERACTION_AND_HOLD_TIME",
  ServiceLevel: "SERVICE_LEVEL",
} as const;
export type NameHistoricalMetric =
  | (typeof NameHistoricalMetric)[keyof typeof NameHistoricalMetric]
  | (string & {});

export const nameHistoricalMetricSchema: EnumSchema<NameHistoricalMetric> =
  s.enumOf<NameHistoricalMetric>(NameHistoricalMetric);
