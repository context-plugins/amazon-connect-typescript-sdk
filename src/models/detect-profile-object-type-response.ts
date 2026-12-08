import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  detectedProfileObjectTypeSchema,
  type DetectedProfileObjectType,
} from "./detected-profile-object-type.js";

export type DetectProfileObjectTypeResponse = {
  /**
   * Detected ProfileObjectType mappings from given objects. A maximum of one mapping is supported.
   */
  detectedProfileObjectTypes?: DetectedProfileObjectType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectProfileObjectTypeResponseSchema: Schema<DetectProfileObjectTypeResponse> =
  s.object<DetectProfileObjectTypeResponse>(
    {
      detectedProfileObjectTypes: s.optional(s.array(s.lazy(() => detectedProfileObjectTypeSchema))),
      _keysMap: {
        detectedProfileObjectTypes: "DetectedProfileObjectTypes",
      },
    },
    { additionalProperties: s.json() },
  );
