import type { NOT_SUPPORTED, STRUCTS } from "./consts.js";

export interface ReferenceObject {
  $ref: string;
  [key: string]: unknown;
}

export interface SchemaObject {
  [key: string]: unknown;
  title?: string;
  description?: string;
  required?: string[];
  enum?: unknown[];
  type?: string;
  items?: OpenAPISchema;
  allOf?: OpenAPISchema[];
  anyOf?: OpenAPISchema[];
  oneOf?: OpenAPISchema[];
  not?: OpenAPISchema;
  properties?: Record<string, OpenAPISchema>;
  additionalProperties?: boolean | OpenAPISchema;
  nullable?: boolean;
  format?: string;
  readOnly?: boolean;
  writeOnly?: boolean;
  patternProperties?: Record<string, OpenAPISchema>;
  "x-patternProperties"?: Record<string, OpenAPISchema>;
}

export type OpenAPISchema = SchemaObject | ReferenceObject;

export interface ParameterObject {
  description?: string;
  schema?: OpenAPISchema;
}

export interface ResponseObject {
  description?: string;
  schema?: OpenAPISchema;
  content?: Record<string, { schema?: OpenAPISchema }>;
}

export interface OpenAPI3 {
  openapi: string;
  [key: string]: unknown;
}

export type PatternPropertiesHandler = (schema: SchemaObject) => SchemaObject;

export interface Options {
  dateToDateTime?: boolean;
  cloneSchema?: boolean;
  supportPatternProperties?: boolean;
  keepNotSupported?: typeof NOT_SUPPORTED[number][];
  strictMode?: boolean;
  removeReadOnly?: boolean;
  removeWriteOnly?: boolean;
  patternPropertiesHandler?: PatternPropertiesHandler;
}

export interface OptionsInternal extends Options {
  _removeProps: string[];
  _structs: typeof STRUCTS;
  _notSupported: typeof NOT_SUPPORTED[number][];
  patternPropertiesHandler: PatternPropertiesHandler;
}
