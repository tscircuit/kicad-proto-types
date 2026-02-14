#!/usr/bin/env bun
import { execSync } from "child_process"
import * as fs from "fs"
import * as path from "path"

const KICAD_SRC_PATH = "./kicad-source-mirror"
const PROTO_PATH = path.join(KICAD_SRC_PATH, "api/proto")
const OUTPUT_PATH = "./lib/types"

// Clean output directory
if (fs.existsSync(OUTPUT_PATH)) {
  fs.rmSync(OUTPUT_PATH, { recursive: true })
}
fs.mkdirSync(OUTPUT_PATH, { recursive: true })

console.log("Generating TypeScript types from KiCad proto files...")
console.log(`Proto source: ${PROTO_PATH}`)
console.log(`Output directory: ${OUTPUT_PATH}`)

try {
  // Use ts-proto to generate TypeScript types from proto files
  const pluginPath = path.resolve("./node_modules/.bin/protoc-gen-ts_proto")

  const command = `bunx --bun protoc \
		--plugin=${pluginPath} \
		--ts_proto_out=${OUTPUT_PATH} \
		--ts_proto_opt=esModuleInterop=true \
		--ts_proto_opt=outputServices=generic-definitions \
		--ts_proto_opt=useExactTypes=false \
		--proto_path=${PROTO_PATH} \
		${PROTO_PATH}/**/*.proto`

  console.log("\nRunning protoc...")
  execSync(command, { stdio: "inherit" })

  console.log("\n✓ TypeScript types generated successfully!")
  console.log(`Check ${OUTPUT_PATH} for the generated files.`)
} catch (error) {
  console.error("Error generating types:", error)
  process.exit(1)
}
