import type { ConfigFile } from "@rtk-query/codegen-openapi";

const config = {
  // schemaFile: "./codegen/run-api/api-docs.json",
  schemaFile: "http://localhost:8080/v3/api-docs",
  apiFile: "./src/services/api.ts",
  apiImport: "api",
  outputFile: "./src/services/run-api/run.generated.ts",
  exportName: "runGeneratedApi",

  hooks: true,
  tag: false,
  flattenArg: false,

  filterEndpoints: ["getRuns", "getRun", "createRun", "updateRun", "deleteRun"],
} satisfies ConfigFile;

export default config;
