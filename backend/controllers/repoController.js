const {
    cloneRepository
} = require("../services/gitService");

const {
    scanDirectory
} = require("../services/scannerService");

const {
    runAgent
} = require("../agent/orchestrator");

async function analyzeRepository(req, res) {

    try {

        const { repoUrl } = req.body;

        if (!repoUrl) {
            return res.status(400).json({
                success: false,
                message: "Repository URL required"
            });
        }

        const repoPath =
            await cloneRepository(repoUrl);

        const repoData =
            scanDirectory(repoPath);

        const agentResult =
    await runAgent(
        repoData.summary,
        repoPath
    );


    return res.json({
    success: true,
    path: repoPath,
    ...repoData,
    ...agentResult
});
    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

module.exports = {
    analyzeRepository
};