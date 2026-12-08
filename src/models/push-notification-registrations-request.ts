import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactConfigurationSchema, type ContactConfiguration } from "./contact-configuration.js";
import { deviceTypeSchema, type DeviceType } from "./device-type.js";

export type PushNotificationRegistrationsRequest = {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** The Amazon Resource Name (ARN) of the Pinpoint application. */
  pinpointAppArn: string;
  /** The push notification token issued by the Apple or Google gateways. */
  deviceToken: string;
  /** The device type to use when sending the message. */
  deviceType: DeviceType;
  contactConfiguration: ContactConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pushNotificationRegistrationsRequestSchema: Schema<PushNotificationRegistrationsRequest> =
  s.object<PushNotificationRegistrationsRequest>(
    {
      clientToken: s.optional(s.string()),
      pinpointAppArn: s.string(),
      deviceToken: s.string(),
      deviceType: deviceTypeSchema,
      contactConfiguration: contactConfigurationSchema,
      _keysMap: {
        clientToken: "ClientToken",
        pinpointAppArn: "PinpointAppArn",
        deviceToken: "DeviceToken",
        deviceType: "DeviceType",
        contactConfiguration: "ContactConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
