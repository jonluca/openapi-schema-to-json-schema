export const isObject = (maybeObj: unknown): maybeObj is Record<string, unknown> =>
  maybeObj !== null && typeof maybeObj === "object";
