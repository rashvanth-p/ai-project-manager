import Layout from "./Layout";

function AIResult() {
  const data = JSON.parse(localStorage.getItem("aiResult"));

  if (!data) {
    return (
      <Layout>
        <div className="container mt-5">
          <h2>No AI Result Found</h2>
        </div>
      </Layout>
    );
  }

  const techStack = data.techStack || {};

  return (
    <Layout>
      <div className="container mt-4">
        <h2 className="mb-4">AI Project Analysis</h2>

        <div className="card shadow p-4">

          <h4>Project</h4>
          <p>{data.project}</p>

          <h4>Modules</h4>
          <ul>
            {(data.modules || []).map((module, index) => (
              <li key={index}>{module}</li>
            ))}
          </ul>

          <h4>Timeline</h4>
          <p>{data.timeline}</p>

          <h4>Team Size</h4>
          <p>{data.teamSize}</p>

          <h4 className="mt-4">Tech Stack</h4>

          {techStack.frontend && (
            <>
              <h5>Frontend</h5>
              <ul>
                {techStack.frontend.map((tech, index) => (
                  <li key={index}>{tech}</li>
                ))}
              </ul>
            </>
          )}

          {techStack.backend && (
            <>
              <h5>Backend</h5>
              <ul>
                {techStack.backend.map((tech, index) => (
                  <li key={index}>{tech}</li>
                ))}
              </ul>
            </>
          )}

          {techStack.database && (
            <>
              <h5>Database</h5>
              <ul>
                {techStack.database.map((tech, index) => (
                  <li key={index}>{tech}</li>
                ))}
              </ul>
            </>
          )}

          {techStack.ai && (
            <>
              <h5>AI</h5>
              <ul>
                {techStack.ai.map((tech, index) => (
                  <li key={index}>{tech}</li>
                ))}
              </ul>
            </>
          )}

        </div>
      </div>
    </Layout>
  );
}

export default AIResult;