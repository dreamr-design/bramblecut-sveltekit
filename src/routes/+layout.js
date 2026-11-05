// Every page prerenders to plain HTML in its own folder (/pricing/ is pricing/index.html) and ships
// no client JavaScript, so every link is a full page load that runs assets/js/main.js
export const prerender = true;
export const csr = false;
export const trailingSlash = 'always';
