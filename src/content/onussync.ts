/**
 * Dashboard origin for OnusSync sign-up. Temporary Vercel URL until the final domain is confirmed;
 * override with NEXT_PUBLIC_ONUSSYNC_DASHBOARD_URL (no path) without touching components.
 */
const dashboardOrigin = (process.env.NEXT_PUBLIC_ONUSSYNC_DASHBOARD_URL?.trim() || 'https://onussync-staff.vercel.app').replace(/\/+$/, '');

export const onusSync = {
  slug: 'onussync',
  name: 'OnusSync',
  brand: 'TuneOnus',
  category: 'AI Customer Engagement',
  icon: '/apps/onussync/icon.svg',
  tagline: 'AI-powered customer support and engagement for businesses.',
  description:
    'OnusSync lets a business put an AI assistant on its website that answers customers from its own documents, captures leads, and hands conversations to staff when a person should take over.',
  detailsPath: '/apps/onussync',
  demoUrl: 'https://ai.tuneonus.com',
  getStartedUrl: `${dashboardOrigin}/login?mode=register`,
  features: [
    { title: 'AI-powered customer support', description: 'Customers get answers around the clock, grounded in the business’s own documents instead of generic replies.' },
    { title: 'Business AI assistants', description: 'Set up an assistant per business with its own instructions, tone, and approved tools, then publish versions when you are ready.' },
    { title: 'Knowledge base', description: 'Upload TXT and Markdown files, control their visibility, and track versions, ingestion status, and indexed content.' },
    { title: 'Website chatbot', description: 'Add a chat widget to your website so visitors can ask questions without leaving the page. A React SDK is also available for custom builds.' },
    { title: 'Human handoff', description: 'When a visitor needs a person, an operator can accept the handoff, reply directly, and return the chat to the AI. Booking requests wait for staff approval, with an audit trail.' },
    { title: 'Conversations and leads', description: 'Review conversation history and manage consented leads and booking requests, with notes on each, in one place.' },
    { title: 'Business dashboard', description: 'One dashboard for assistants, knowledge, conversations, locations, staff, and widget installations.' },
    { title: 'Multi-tenant workspaces', description: 'Each business gets its own isolated workspace, with owner and operator roles controlling who can do what.' },
  ],
} as const;
