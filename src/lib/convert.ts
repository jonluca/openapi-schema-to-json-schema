import convertFromSchema from "./converters/schema.js";
import convertFromParameter from "./converters/parameter.js";

export const fromSchema = convertFromSchema;
export const fromParameter = convertFromParameter;

export default {
  fromSchema: convertFromSchema,
  fromParameter: convertFromParameter,
};
