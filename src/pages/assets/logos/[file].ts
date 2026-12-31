import type { APIRoute } from 'astro';
import { getBrands, logoFiles } from '../../../lib/brands';

/** Client logos as small local files (see lib/brands). */
export async function getStaticPaths() {
  await getBrands();
  return [...logoFiles.keys()].map((file) => ({ params: { file } }));
}

export const GET: APIRoute = async ({ params }) => {
  await getBrands();
  return new Response(new Uint8Array(logoFiles.get(params.file!)!), { headers: { 'Content-Type': 'image/webp' } });
};
