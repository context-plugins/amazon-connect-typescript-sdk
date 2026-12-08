import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of chat integration event. */
export const TypeChatEvent = {
  Disconnect: "DISCONNECT",
  Message: "MESSAGE",
  Event: "EVENT",
} as const;
export type TypeChatEvent = (typeof TypeChatEvent)[keyof typeof TypeChatEvent] | (string & {});

export const typeChatEventSchema: EnumSchema<TypeChatEvent> = s.enumOf<TypeChatEvent>(TypeChatEvent);
