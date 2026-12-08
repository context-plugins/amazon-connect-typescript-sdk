import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routingCriteriaInputSchema, type RoutingCriteriaInput } from "./routing-criteria-input.js";

export type ContactsRoutingDataRequest = {
  /**
   * The number of seconds to add or subtract from the contact's routing age. Contacts are routed to
   * agents on a first-come, first-serve basis. This means that changing their amount of time in
   * queue compared to others also changes their position in queue.
   */
  queueTimeAdjustmentSeconds?: number;
  /**
   * Priority of the contact in the queue. The default priority for new contacts is 5. You can raise
   * the priority of a contact compared to other contacts in the queue by assigning them a higher
   * priority, such as 1 or 2.
   */
  queuePriority?: number;
  routingCriteria?: RoutingCriteriaInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsRoutingDataRequestSchema: Schema<ContactsRoutingDataRequest> =
  s.object<ContactsRoutingDataRequest>(
    {
      queueTimeAdjustmentSeconds: s.optional(s.int()),
      queuePriority: s.optional(s.int()),
      routingCriteria: s.optional(s.lazy(() => routingCriteriaInputSchema)),
      _keysMap: {
        queueTimeAdjustmentSeconds: "QueueTimeAdjustmentSeconds",
        queuePriority: "QueuePriority",
        routingCriteria: "RoutingCriteria",
      },
    },
    { additionalProperties: s.json() },
  );
