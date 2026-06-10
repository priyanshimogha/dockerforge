const fs = require("fs");
const path = require("path");
const { exec } = require("child_process");

function saveDockerfile(repoPath, dockerfileContent) {

    const dockerfilePath =
        path.join(repoPath, "Dockerfile");

    fs.writeFileSync(
        dockerfilePath,
        dockerfileContent
    );

    return dockerfilePath;
}

function buildImage(repoPath) {

    return new Promise((resolve) => {

        const imageName =
            `dockerforge-${Date.now()}`;

        exec(
            `docker build -t ${imageName} .`,
            {
                cwd: repoPath
            },
            (error, stdout, stderr) => {

                if (error) {

                    return resolve({
                        success: false,
                        logs: stderr,
                        imageName
                    });
                }

                resolve({
                    success: true,
                    logs: stdout,
                    imageName
                });
            }
        );
    });
}

function verifyContainer(imageName) {

    return new Promise((resolve) => {

        const containerName =
            `dockerforge-test-${Date.now()}`;

        exec(
            `docker run -d --name ${containerName} ${imageName}`,
            (error, stdout, stderr) => {

                if (error) {

                    return resolve({
                        success: false,
                        logs: stderr || error.message,
                        containerName
                    });
                }

                resolve({
                    success: true,
                    containerId: stdout.trim(),
                    containerName
                });
            }
        );
    });
}

module.exports = {
    saveDockerfile,
    buildImage,
    verifyContainer
};