import { useMemo, useState } from "react";
import { useAutoClearMessage } from "../hooks/useAutoClearMessage";

const githubRepoRegex =
  /^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/?$/;

export default function JobCard({ job, canSubmit, onApply }) {
  const [repoUrl, setRepoUrl] = useState("");
  // const [state, setState] = useState({ loading: false, ok: false, error: "" });

  const [loading, setLoading] = useState(false);
  const [ok, setOk] = useState(false);
  const { message: error, setMessage: setError } = useAutoClearMessage(4000);

  const isValidRepo = useMemo(
    () => githubRepoRegex.test((repoUrl || "").trim()),
    [repoUrl],
  );

  async function handleSubmit() {
    setLoading(true);
    setOk(false);
    setError("");

    try {
      if (!isValidRepo)
        throw new Error("La URL debe ser un repo válido de GitHub.");

      await onApply(job.id, repoUrl.trim());

      setOk(true);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="jobCard">
      <div className="jobHeader">
        <strong>{job.title}</strong>
       {ok && <span className="badge">Submitted ✅</span>}

      </div>

      <div className="stack">
        <input
          className={`input ${repoUrl && !isValidRepo ? "inputError" : ""}`}
          value={repoUrl}
          onChange={(e) => {
            setRepoUrl(e.target.value);
            // si edita, limpiamos éxito/errores previos para no confundir
            
          }}
          placeholder="https://github.com/usuario/repo"
        />

        {repoUrl && !isValidRepo && (
          <span className="validationText">
            URL inválida. Formato esperado: https://github.com/usuario/repo
          </span>
        )}

        <button
          className="btn primary"
          onClick={handleSubmit}
          disabled={!canSubmit || !isValidRepo || loading}
          title={!canSubmit ? "Primero obtené tus datos (Step 2)" : ""}
        >
          {loading ? "Enviando..." : "Submit"}
        </button>

        {error && <div className="errorBox small">{error}</div>}
      </div>
    </div>
  );
}

