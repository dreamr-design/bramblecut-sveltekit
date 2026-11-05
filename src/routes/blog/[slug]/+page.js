import { posts, postPage } from '#lib/blog.js';

export const entries = () => posts.map(({ slug }) => ({ slug }));
export const load = ({ params }) => postPage(params.slug);
