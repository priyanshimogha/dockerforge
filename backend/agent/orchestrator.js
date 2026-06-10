const {
    generateDockerfile,
    fixDockerfile
} = require("../services/aiService");

const {
    saveDockerfile,
    buildImage,
    verifyContainer
} = require("../services/dockerService");



async function runAgent(summary, repoPath) {

    let dockerfile =
        await generateDockerfile(summary);

    const attempts = [];

    for(let i = 1; i <= 3; i++) {

        saveDockerfile(
            repoPath,
            dockerfile
        );

        const buildResult =
            await buildImage(repoPath);

        attempts.push({
            attempt: i,
            success: buildResult.success
        });

        if(buildResult.success) {

    const runResult =
        await verifyContainer(
            buildResult.imageName
        );

    return {
        success: true,
        dockerfile,
        buildResult,
        runResult,
        attempts
    };
}

        dockerfile =
            await fixDockerfile(
                summary,
                dockerfile,
                buildResult.logs
            );
    }

   return {
    success: false,
    dockerfile,
    buildResult: null,
    attempts
};
}

module.exports = {
    runAgent
};