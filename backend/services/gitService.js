const simpleGit = require("simple-git");
const path = require("path");
const fs = require("fs");

const git = simpleGit();

async function cloneRepository(repoUrl) {

    const repoName =
        Date.now() + "-" +
        repoUrl.split("/").pop().replace(".git", "");

    const clonePath = path.join(
        __dirname,
        "..",
        "temp",
        repoName
    );

    if (!fs.existsSync(clonePath)) {
        fs.mkdirSync(clonePath, { recursive: true });
    }

    await git.clone(repoUrl, clonePath);

    return clonePath;
}

module.exports = {
    cloneRepository
};