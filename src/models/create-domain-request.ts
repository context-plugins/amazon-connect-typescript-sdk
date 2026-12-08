import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serverSideEncryptionConfigurationSchema,
  type ServerSideEncryptionConfiguration,
} from "./server-side-encryption-configuration.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateDomainRequest = {
  /** The name of the domain. */
  name: string;
  /** A brief description of this domain. */
  description?: string;
  serverSideEncryptionConfiguration: ServerSideEncryptionConfiguration;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** A list of tags you want added to the domain. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDomainRequestSchema: Schema<CreateDomainRequest> = s.object<CreateDomainRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    serverSideEncryptionConfiguration: serverSideEncryptionConfigurationSchema,
    clientToken: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      name: "Name",
      description: "Description",
      serverSideEncryptionConfiguration: "ServerSideEncryptionConfiguration",
      clientToken: "ClientToken",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
