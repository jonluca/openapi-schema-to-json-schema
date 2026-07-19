import type { JSONSchema4 } from "json-schema";
import type { OpenAPISchema, Options, ParameterObject, ResponseObject } from "./types.js";

declare function openapiSchemaToJsonSchema(schema: OpenAPISchema, options?: Options): JSONSchema4;

declare namespace openapiSchemaToJsonSchema {
  function fromSchema(schema: OpenAPISchema, options?: Options): JSONSchema4;
  function openapiSchemaToJsonSchema(schema: OpenAPISchema, options?: Options): JSONSchema4;
  function fromParameter(parameter: ParameterObject | ResponseObject, options?: Options): JSONSchema4;
}

export = openapiSchemaToJsonSchema;
