// Starts the local Node API adapter on a dedicated port so it never collides
// with other local servers. The Next.js dev proxy targets this port.
process.env.PORT = process.env.DEV_API_PORT || process.env.PORT || '3100';
await import('../server.mjs');
