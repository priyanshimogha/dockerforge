const { GoogleGenerativeAI } =
require("@google/generative-ai");

const genAI =
    new GoogleGenerativeAI(
        process.env.GEMINI_API_KEY
    );

async function generateDockerfile(summary) {

    const prompt = `
You are a senior Docker engineer.

Generate a production-ready Dockerfile.

Repository Summary:

${summary}

Rules:
1. Return ONLY Dockerfile text.
2. No markdown.
3. No explanations.
4. Use Docker best practices.
5. Install dependencies correctly.
6. Include CMD instruction.
7. Include EXPOSE instruction.
`;

    const MAX_RETRIES = 3;

    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {

        try {

        const model =
    genAI.getGenerativeModel({
        model: "gemini-2.5-flash"
    });

            const result =
                await model.generateContent(prompt);

            let dockerfile =
                result.response.text();

            dockerfile = dockerfile
                .replace(/```dockerfile/g, "")
                .replace(/```/g, "")
                .trim();

            return dockerfile;

        } catch (error) {

            console.error(
                `Gemini attempt ${attempt} failed:`,
                error.message
            );

            if (attempt === MAX_RETRIES) {
                throw new Error(
                    "Unable to generate Dockerfile. Gemini service unavailable."
                );
            }

            await new Promise(resolve =>
                setTimeout(resolve, 2000)
            );
        }
    }
}
async function fixDockerfile(
    summary,
    currentDockerfile,
    buildError
) {

    const prompt = `
You generated this Dockerfile:

${currentDockerfile}

Docker build failed.

Build Error:

${buildError}

Repository Summary:

${summary}

Fix the Dockerfile.

Return ONLY Dockerfile code.
`;

    const model =
        genAI.getGenerativeModel({
            model: "gemini-2.5-flash"
        });

    const result =
        await model.generateContent(prompt);

    return result.response.text()
        .replace(/```dockerfile/g, "")
        .replace(/```/g, "")
        .trim();
}

module.exports = {
    generateDockerfile,
    fixDockerfile
};