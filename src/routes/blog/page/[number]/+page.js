import { laterPages, listPage } from '#lib/blog.js';

export const entries = laterPages;
export const load = ({ params }) => listPage(Number(params.number));
