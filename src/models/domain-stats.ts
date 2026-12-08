import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainStats = {
  /** The total number of profiles currently in the domain. */
  profileCount?: number;
  /**
   * The number of profiles that you are currently paying for in the domain. If you have more than
   * 100 objects associated with a single profile, that profile counts as two profiles. If you have
   * more than 200 objects, that profile counts as three, and so on.
   */
  meteringProfileCount?: number;
  /** The total number of objects in domain. */
  objectCount?: number;
  /** The total size, in bytes, of all objects in the domain. */
  totalSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainStatsSchema: Schema<DomainStats> = s.object<DomainStats>(
  {
    profileCount: s.optional(s.int()),
    meteringProfileCount: s.optional(s.int()),
    objectCount: s.optional(s.int()),
    totalSize: s.optional(s.int()),
    _keysMap: {
      profileCount: "ProfileCount",
      meteringProfileCount: "MeteringProfileCount",
      objectCount: "ObjectCount",
      totalSize: "TotalSize",
    },
  },
  { additionalProperties: s.json() },
);
