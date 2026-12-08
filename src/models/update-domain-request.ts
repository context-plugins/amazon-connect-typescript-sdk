import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serverSideEncryptionConfigurationSchema,
  type ServerSideEncryptionConfiguration,
} from "./server-side-encryption-configuration.js";

export type UpdateDomainRequest = {
  /** The identifier of the domain to be updated. */
  domainId: string;
  /** The name of the domain. */
  name: string;
  /** A brief description about this domain. */
  description?: string;
  serverSideEncryptionConfiguration: ServerSideEncryptionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDomainRequestSchema: Schema<UpdateDomainRequest> = s.object<UpdateDomainRequest>(
  {
    domainId: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    serverSideEncryptionConfiguration: serverSideEncryptionConfigurationSchema,
    _keysMap: {
      domainId: "DomainId",
      name: "Name",
      description: "Description",
      serverSideEncryptionConfiguration: "ServerSideEncryptionConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
