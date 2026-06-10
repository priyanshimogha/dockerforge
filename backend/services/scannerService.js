const fs = require("fs");
const path = require("path");

function detectFramework(packageJson) {

    const deps = {
        ...(packageJson.dependencies || {}),
        ...(packageJson.devDependencies || {})
    };

    if (deps.express) return "Express";
    if (deps.react) return "React";
    if (deps.next) return "Next.js";

    return "Unknown";
}

function detectPackageManager(files) {

    if (files.includes("pnpm-lock.yaml"))
        return "pnpm";

    if (files.includes("yarn.lock"))
        return "yarn";

    if (files.includes("package-lock.json"))
        return "npm";

    return "npm";
}

function detectStartScript(packageJson) {

    if (!packageJson?.scripts)
        return null;

    if (packageJson.scripts.start)
        return packageJson.scripts.start;

    if (packageJson.scripts.dev)
        return packageJson.scripts.dev;

    return null;
}

function detectEntryPoint(files) {

    const commonFiles = [
        "server.js",
        "app.js",
        "index.js",
        "main.js"
    ];

    for (const file of commonFiles) {
        if (files.includes(file)) {
            return file;
        }
    }

    return null;
}

function extractProjectInfo(packageJson) {

    return {

        name: packageJson.name,

        version: packageJson.version,

        dependencies: Object.keys(
            packageJson.dependencies || {}
        ),

        devDependencies: Object.keys(
            packageJson.devDependencies || {}
        ),

        scripts: packageJson.scripts || {}
    };
}

function createRepositorySummary(data) {

    return `
Repository Type: ${data.repoType}
Framework: ${data.framework}
Package Manager: ${data.packageManager}
Start Script: ${data.startScript}
Dependencies: ${data.projectInfo?.dependencies?.join(", ") || ""}
`;
}

function scanDirectory(repoPath) {

    const rootFiles =
        fs.readdirSync(repoPath);

    let repoType = "Unknown";
    let framework = "Unknown";
    let packageJsonData = null;

    if (rootFiles.includes("package.json")) {

        repoType = "Node.js";

        const packagePath =
            path.join(repoPath, "package.json");

        packageJsonData = JSON.parse(
            fs.readFileSync(packagePath, "utf8")
        );

        framework =
            detectFramework(packageJsonData);
    }

    const result = {

        repoType,

        framework,

        packageManager:
            detectPackageManager(rootFiles),

        startScript:
            packageJsonData
                ? detectStartScript(packageJsonData)
                : null,

        files: rootFiles,

        projectInfo:
            packageJsonData
                ? extractProjectInfo(packageJsonData)
                : null,

        entryPoint:
            detectEntryPoint(rootFiles),
    };

    result.summary =
        createRepositorySummary(result);

    return result;
}

module.exports = {
    scanDirectory
};