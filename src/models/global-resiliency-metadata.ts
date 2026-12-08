import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GlobalResiliencyMetadata = {
  /**
   * The current AWS region in which the contact is active. This indicates where the contact is
   * being processed in real-time.
   */
  activeRegion?: string;
  /**
   * The AWS region where the contact was originally created and initiated. This may differ from the
   * ActiveRegion if the contact has been transferred across regions.
   */
  originRegion?: string;
  /** The identifier of the traffic distribution group. */
  trafficDistributionGroupId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalResiliencyMetadataSchema: Schema<GlobalResiliencyMetadata> =
  s.object<GlobalResiliencyMetadata>(
    {
      activeRegion: s.optional(s.string()),
      originRegion: s.optional(s.string()),
      trafficDistributionGroupId: s.optional(s.string()),
      _keysMap: {
        activeRegion: "ActiveRegion",
        originRegion: "OriginRegion",
        trafficDistributionGroupId: "TrafficDistributionGroupId",
      },
    },
    { additionalProperties: s.json() },
  );
