import { useEffect, useState } from "react";
import "./App.css";
import { useNimbleApi } from "./hooks/useNimbleApi";
import { useAutoClearMessage } from "./hooks/useAutoClearMessage";
import JobCard from "./components/JobCard";

export default function App() {
  const api = useNimbleApi();

  const [email, setEmail] = useState("");
  const [candidate, setCandidate] = useState(null);
  const [jobs, setJobs] = useState([]);


const { message: error, setMessage: setError } = useAutoClearMessage(4000);

  const [loadingCandidate, setLoadingCandidate] = useState(false);
  const [loadingJobs, setLoadingJobs] = useState(false);

  const canSubmit = !!candidate?.uuid && !!candidate?.candidateId && !!candidate?.applicationId;

  async function handleGetCandidate() {
    setError("");
    setCandidate(null);
    setLoadingCandidate(true);
    try {
      const data = await api.getCandidateByEmail(email);
      setCandidate(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoadingCandidate(false);
    }
  }

  async function loadJobs() {
    setLoadingJobs(true);
    setError("");
    try {
      const data = await api.getJobs();
      setJobs(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoadingJobs(false);
    }
  }

  useEffect(() => {
    loadJobs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleApply(jobId, repoUrl) {
    if (!canSubmit) throw new Error("Primero obtené tus datos de candidato.");
    return api.applyToJob({
      uuid: candidate.uuid,
      candidateId: candidate.candidateId,
      applicationId: candidate.applicationId,
      jobId,
      repoUrl,
    });
  }

  return (
    <div className="page">
      <h1>Nimble Gravity — Challenge</h1>

      <section className="card">
        <div className="stack">
          <label>Email</label>
          <input
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@email.com"
          />

          <div className="row">
            <button
              className="btn primary"
              onClick={handleGetCandidate}
              disabled={loadingCandidate}
            >
              {loadingCandidate ? "Buscando..." : "Get candidate"}
            </button>

            <button className="btn" onClick={loadJobs} disabled={loadingJobs}>
              {loadingJobs ? "Cargando..." : "Refresh jobs"}
            </button>
          </div>
        </div>

        {candidate && (
          <div className="successBox">
            <div className="candidateInfo">
              <strong className="candidateName">
                {candidate.firstName} {candidate.lastName}
              </strong>

              <div className="candidateMeta">
                <div>
                  <span className="labelKey">UUID:</span> {candidate.uuid}
                </div>
                <div>
                  <span className="labelKey">Candidate ID:</span> {candidate.candidateId}
                </div>
                <div>
                  <span className="labelKey">Application ID:</span> {candidate.applicationId}
                </div>
              </div>
            </div>
          </div>
        )}

        {error && <div className="errorBox">{error}</div>}
      </section>

      <section className="card">
        <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ margin: 0 }}>Open Positions</h2>
          {loadingJobs && <span className="muted">Cargando...</span>}
        </div>

        <div className="jobs">
          {jobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              canSubmit={canSubmit}
              onApply={handleApply}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
