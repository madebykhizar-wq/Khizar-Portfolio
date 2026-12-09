/**
 * Single entry point for the public (unauthenticated) website endpoints.
 *
 * The Vercel Hobby plan allows at most 12 serverless functions per
 * deployment, so the contact form and the packaging brief tool share this
 * one function. vercel.json rewrites keep their public URLs unchanged:
 *   /api/contact            → /api/public?endpoint=contact
 *   /api/ai/packaging-brief → /api/public?endpoint=packaging-brief
 * The handlers themselves live in api/_handlers/ (underscore folders are
 * not deployed as separate functions).
 */
import contact from './_handlers/contact.js';
import packagingBrief from './_handlers/packaging-brief.js';
import { sendJson } from './_utils/auth.js';

const HANDLERS = {
  contact,
  'packaging-brief': packagingBrief,
};

function endpointFrom(req) {
  if (req.query && typeof req.query.endpoint === 'string') return req.query.endpoint;
  try {
    return new URL(req.url || '', 'http://localhost').searchParams.get('endpoint') || '';
  } catch {
    return '';
  }
}

export default async function handler(req, res) {
  const name = endpointFrom(req);
  const target = Object.prototype.hasOwnProperty.call(HANDLERS, name) ? HANDLERS[name] : null;
  if (!target) return sendJson(res, 404, { ok: false, error: 'not_found' });
  return target(req, res);
}
