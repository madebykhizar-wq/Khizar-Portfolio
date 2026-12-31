/** One log line that says why Gemini refused a request (bad key, unverified project, quota). */
export async function geminiError(res) {
  const e = (await res.json().catch(() => null))?.error || {};
  const reason = (e.details || []).map((d) => d.reason).filter(Boolean).join(',');
  return [res.status, e.status, reason, String(e.message || '').slice(0, 240)].filter(Boolean).join(' | ');
}
