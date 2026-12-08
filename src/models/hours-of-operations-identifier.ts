import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HoursOfOperationsIdentifier = {
  /** Name of the hours of operation */
  name: string;
  /** Unique identifier of the hours of operation. */
  id: string;
  /** Amazon Resource Name (ARN) of the hours of operations. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hoursOfOperationsIdentifierSchema: Schema<HoursOfOperationsIdentifier> =
  s.object<HoursOfOperationsIdentifier>(
    {
      name: s.string(),
      id: s.string(),
      arn: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        id: "Id",
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
