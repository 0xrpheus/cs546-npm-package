import fs from "fs";
import path from "path";

const projectRoot = process.env.INIT_CWD;

if (!projectRoot) {
  console.error("couldn't find the project root... aborting script");
  process.exit(1);
}

const packageJsonPath = path.join(projectRoot, "package.json");

console.log(`modifying the package.json at: ${packageJsonPath}`);

try {
  if (!fs.existsSync(packageJsonPath)) {
    console.warn("package.json not found in project root... no changes made.");
    process.exit(0);
  }

  const packageJsonContent = fs.readFileSync(packageJsonPath, "utf8");
  const packageJson = JSON.parse(packageJsonContent);

  if (!packageJson.scripts) {
    packageJson.scripts = {};
  }

  // ALL MODIFICATIONS HERE
  packageJson.type = "module";
  packageJson.scripts.start = "node app.js";

  fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));

  console.log("updated package.json!");
  console.log('   - set "type" to "module"');
  console.log('   - added "start": "node app.js" script');
} catch (error) {
  console.error("an error occurred while modifying package.json:", error);
  process.exit(1);
}
