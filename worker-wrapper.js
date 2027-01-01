import handler from './_worker.js';
export default {
  async fetch(request, env, ctx) {
    try {
      return await handler.fetch(request, env, ctx);
    } catch (e) {
      return new Response('Worker error: ' + (e && e.stack ? e.stack : String(e)), { status: 500, headers: { 'content-type': 'text/plain; charset=utf-8' } });
    }
  }
};
