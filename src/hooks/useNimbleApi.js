import { fetchJson } from "../api/client";

const BASE_URL =
  "https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net";

export function useNimbleApi() {
  async function getCandidateByEmail(email) {
    const cleanEmail = (email || "").trim();

        if (!cleanEmail) throw new Error("Ingresá tu email.");

    return fetchJson(
      `${BASE_URL}/api/candidate/get-by-email?email=${encodeURIComponent(cleanEmail)}`
    );
  }

  async function getJobs() {
    const data = await fetchJson(`${BASE_URL}/api/jobs/get-list`);
    return Array.isArray(data) ? data : [];
  }

  async function applyToJob({ uuid, candidateId, applicationId, jobId, repoUrl }) {
    const body = {
      uuid: String(uuid),
      candidateId: String(candidateId),
      applicationId: String(applicationId),
      jobId: String(jobId),
      repoUrl: String(repoUrl),
    };

    const data = await fetchJson(`${BASE_URL}/api/candidate/apply-to-job`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!data?.ok) throw new Error("Ha ocurrido un inconveniente, intente nuevamente!");
    return data;
  }

  return { getCandidateByEmail, getJobs, applyToJob };
}
