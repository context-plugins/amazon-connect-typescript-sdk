import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pointOfInterestSchema, type PointOfInterest } from "./point-of-interest.js";

export type ExtractedInformationValue = {
  /** The text content of the extracted value. */
  content: string;
  /** The sections in the conversation that indicate where the extracted value was found. */
  pointsOfInterest: PointOfInterest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extractedInformationValueSchema: Schema<ExtractedInformationValue> =
  s.object<ExtractedInformationValue>(
    {
      content: s.string(),
      pointsOfInterest: s.array(s.lazy(() => pointOfInterestSchema)),
      _keysMap: {
        content: "Content",
        pointsOfInterest: "PointsOfInterest",
      },
    },
    { additionalProperties: s.json() },
  );
