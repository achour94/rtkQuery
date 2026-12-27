import { generateEndpoints } from "@rtk-query/codegen-openapi";
import runConfig from "./run-api/run.codegen.ts";

async function run() {
  await generateEndpoints(runConfig);

  console.log("Run API successfully generated");
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
