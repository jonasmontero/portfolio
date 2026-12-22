import type { APIRoute } from 'astro';
import { parseContact, rateLimited, sendContact } from '../../lib/contact';

// The only route rendered on the server. Everything else is static HTML.
export const prerender = false;

// The form works without JavaScript: a plain POST answered with a 303 to a
// static result page, so the back button never re-submits.
function redirect(path: string): Response {
  return new Response(null, { status: 303, headers: { Location: path } });
}

function clientIp(request: Request, fallback: string): string {
  // Behind Cloudflare the socket address is Cloudflare's, so prefer its header.
  return request.headers.get('cf-connecting-ip')
    ?? request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
    ?? fallback;
}

// Every browser sends Origin on a form POST, so a missing one is refused too.
// url.origin is in the list for local runs; behind the proxy it never matches.
const ALLOWED_ORIGINS = ['https://jonasmontero.com', 'https://www.jonasmontero.com'];

export const POST: APIRoute = async ({ request, clientAddress, url }) => {
  const origin = request.headers.get('origin');
  if (!origin || (!ALLOWED_ORIGINS.includes(origin) && origin !== url.origin)) {
    return new Response('Forbidden', { status: 403 });
  }

  const ip = clientIp(request, clientAddress);
  if (rateLimited(ip)) {
    return redirect('/contact/error?reason=limit');
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return redirect('/contact/error?reason=invalid');
  }

  const parsed = parseContact(form);
  if (!parsed.ok) {
    return redirect(parsed.reason === 'spam' ? '/contact/sent' : '/contact/error?reason=invalid');
  }

  try {
    await sendContact(parsed.value, ip);
  } catch (error) {
    // Logged without the message body: the visitor's text stays out of logs.
    console.error('contact: delivery failed', error instanceof Error ? error.message : error);
    return redirect('/contact/error?reason=delivery');
  }

  return redirect('/contact/sent');
};
