import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identityManagementTypeSchema, type IdentityManagementType } from "./identity-management-type.js";
import { instanceStatusReasonSchema, type InstanceStatusReason } from "./instance-status-reason.js";
import { instanceStatusSchema, type InstanceStatus } from "./instance-status.js";

export type Instance = {
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  id?: string;
  /** The Amazon Resource Name (ARN) of the instance. */
  arn?: string;
  /** The identity management type. */
  identityManagementType?: IdentityManagementType;
  /** The alias of instance. */
  instanceAlias?: string;
  /** When the instance was created. */
  createdTime?: Date;
  /** The service role of the instance. */
  serviceRole?: string;
  /** The state of the instance. */
  instanceStatus?: InstanceStatus;
  statusReason?: InstanceStatusReason;
  /** Whether inbound calls are enabled. */
  inboundCallsEnabled?: boolean;
  /** Whether outbound calls are enabled. */
  outboundCallsEnabled?: boolean;
  /** This URL allows contact center users to access the Connect Customer admin website. */
  instanceAccessUrl?: string;
  /** The tags of an instance. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceSchema: Schema<Instance> = s.object<Instance>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    identityManagementType: s.optional(s.lazy(() => identityManagementTypeSchema)),
    instanceAlias: s.optional(s.string()),
    createdTime: s.optional(s.dateTime()),
    serviceRole: s.optional(s.string()),
    instanceStatus: s.optional(s.lazy(() => instanceStatusSchema)),
    statusReason: s.optional(s.lazy(() => instanceStatusReasonSchema)),
    inboundCallsEnabled: s.optional(s.boolean()),
    outboundCallsEnabled: s.optional(s.boolean()),
    instanceAccessUrl: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      id: "Id",
      arn: "Arn",
      identityManagementType: "IdentityManagementType",
      instanceAlias: "InstanceAlias",
      createdTime: "CreatedTime",
      serviceRole: "ServiceRole",
      instanceStatus: "InstanceStatus",
      statusReason: "StatusReason",
      inboundCallsEnabled: "InboundCallsEnabled",
      outboundCallsEnabled: "OutboundCallsEnabled",
      instanceAccessUrl: "InstanceAccessUrl",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
