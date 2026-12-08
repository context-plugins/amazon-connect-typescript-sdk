import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HoursOfOperationsDisassociateHoursRequest = {
  /**
   * The Amazon Resource Names (ARNs) of the parent hours of operation resources to disassociate
   * with the child hours of operation resource.
   */
  parentHoursOfOperationIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hoursOfOperationsDisassociateHoursRequestSchema: Schema<HoursOfOperationsDisassociateHoursRequest> =
  s.object<HoursOfOperationsDisassociateHoursRequest>(
    {
      parentHoursOfOperationIds: s.array(s.string()),
      _keysMap: {
        parentHoursOfOperationIds: "ParentHoursOfOperationIds",
      },
    },
    { additionalProperties: s.json() },
  );
