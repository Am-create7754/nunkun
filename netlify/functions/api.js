// Netlify function: the whole Express API. /api/* is rewritten here in netlify.toml.
// The code lives in backend/ so it uses backend/node_modules.
export { handler } from '../../backend/netlify.js';
