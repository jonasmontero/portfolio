// One place for the facts every page repeats, so the header, the footer, the
// structured data and llms.txt cannot drift apart.

// Read at BUILD time, so in Coolify it must be marked as a build variable.
// ⚠️ Failing the build is deliberate: the previous fallback was a GitHub
// noreply address, which silently swallowed every message sent to it.
function publicContactEmail(): string {
  const value = import.meta.env.PUBLIC_CONTACT_EMAIL;
  if (!value || !value.includes('@')) {
    throw new Error('PUBLIC_CONTACT_EMAIL is not set. See .env.example.');
  }
  return value;
}

export const site = {
  name: 'Jonas Montero',
  role: 'Twilio, voice and messaging systems for home-service businesses',
  url: 'https://jonasmontero.com',
  description:
    'I build, rescue and secure the phone and messaging systems small businesses depend on: IVRs, voice agents, SMS and lead intake on Twilio, VAPI and n8n, plus the operations platforms behind them.',
  contactEmail: publicContactEmail(),
  github: 'https://github.com/jonasmontero',
  linkedin: 'https://linkedin.com/in/jonasmontero',
};

export const contactHref = `mailto:${site.contactEmail}`;

// The form is the primary way in; the mailto stays as the fallback on that page.
export const contactPage = '/contact';
