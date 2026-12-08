import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { summaryModeSchema, type SummaryMode } from "./summary-mode.js";

export type SummaryConfiguration = {
  /**
   * The summary modes that determine what type of summarization is generated. Valid values:
   * PostContact | AutomatedInteraction | ContactChain.
   */
  summaryModes: SummaryMode[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const summaryConfigurationSchema: Schema<SummaryConfiguration> = s.object<SummaryConfiguration>(
  {
    summaryModes: s.array(s.lazy(() => summaryModeSchema)),
    _keysMap: {
      summaryModes: "SummaryModes",
    },
  },
  { additionalProperties: s.json() },
);
