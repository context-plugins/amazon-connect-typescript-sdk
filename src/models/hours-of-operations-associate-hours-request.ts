import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  parentHoursOfOperationConfigSchema,
  type ParentHoursOfOperationConfig,
} from "./parent-hours-of-operation-config.js";

export type HoursOfOperationsAssociateHoursRequest = {
  /**
   * The Amazon Resource Names (ARNs) of the parent hours of operation resources to associate with
   * the child hours of operation resource.
   */
  parentHoursOfOperationConfigs: ParentHoursOfOperationConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hoursOfOperationsAssociateHoursRequestSchema: Schema<HoursOfOperationsAssociateHoursRequest> =
  s.object<HoursOfOperationsAssociateHoursRequest>(
    {
      parentHoursOfOperationConfigs: s.array(s.lazy(() => parentHoursOfOperationConfigSchema)),
      _keysMap: {
        parentHoursOfOperationConfigs: "ParentHoursOfOperationConfigs",
      },
    },
    { additionalProperties: s.json() },
  );
