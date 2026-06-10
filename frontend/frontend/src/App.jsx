import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [repoUrl, setRepoUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!repoUrl.trim()) {
      alert("Please enter a GitHub repository URL");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/repo/analyze",
        {
          repoUrl,
        }
      );

      setResult(response.data);
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Failed to analyze repository"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1 className="title">🚀 DockerForge</h1>

      <p className="subtitle">
  AI-Powered Dockerfile Generator
</p>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter GitHub Repository URL"
          value={repoUrl}
          onChange={(e) => setRepoUrl(e.target.value)}
        />

        <button onClick={handleAnalyze}>
          {loading ? "Analyzing..." : "Analyze"}
        </button>
      </div>

      {result && (
        <>
          <div className="card">
            <h2>Repository Information</h2>

            <p>
              <strong>Repository Type:</strong>{" "}
              {result.repoType}
            </p>

            <p>
              <strong>Framework:</strong>{" "}
              {result.framework}
            </p>

            <p>
              <strong>Package Manager:</strong>{" "}
              {result.packageManager}
            </p>

            <p>
              <strong>Entry Point:</strong>{" "}
              {result.entryPoint}
            </p>

            <p>
              <strong>Start Script:</strong>{" "}
              {result.startScript}
            </p>
          </div>

          <div className="card">
            <h2>Build Status</h2>

            <p
              className={
                result.buildResult?.success
                  ? "status-success"
                  : "status-failed"
              }
            >
              {result.buildResult?.success
                ? "✅ Build Successful"
                : "❌ Build Failed"}
            </p>

            {result.buildResult?.imageName && (
              <p>
                <strong>Image Name:</strong>{" "}
                {result.buildResult.imageName}
              </p>
            )}
          </div>

          {result.runResult && (
            <div className="card">
              <h2>Container Status</h2>

              <p
                className={
                  result.runResult.success
                    ? "status-success"
                    : "status-failed"
                }
              >
                {result.runResult.success
                  ? "✅ Container Running"
                  : "❌ Container Failed"}
              </p>

              {result.runResult.containerName && (
                <p>
                  <strong>Container Name:</strong>{" "}
                  {result.runResult.containerName}
                </p>
              )}

              {result.runResult.containerId && (
                <p>
                  <strong>Container ID:</strong>{" "}
                  {result.runResult.containerId}
                </p>
              )}
              {result.runResult?.logs && (
  <pre className="dockerfile">
    {result.runResult.logs}
  </pre>
)}
            </div>
          )}

          <div className="card">
            <h2>Generated Dockerfile</h2>

            <pre className="dockerfile">
              {result.dockerfile}
            </pre>
          </div>
        </>
      )}
    </div>
  );
}

export default App;