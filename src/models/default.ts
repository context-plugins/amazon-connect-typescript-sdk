import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The default font family to use in the workspace theme. */
export const Default = {
  Arial: "Arial",
  CourierNew: "Courier New",
  Georgia: "Georgia",
  TimesNewRoman: "Times New Roman",
  Trebuchet: "Trebuchet",
  Verdana: "Verdana",
} as const;
export type Default = (typeof Default)[keyof typeof Default] | (string & {});

export const defaultSchema: EnumSchema<Default> = s.enumOf<Default>(Default);
