// The blog: every post in ./posts, newest first, and the list pages at /blog/, /blog/page/2/ and on
import { error } from '@sveltejs/kit';

export const POSTS_PER_PAGE = 6;
const LIST = { title: "Farm notes | Bramblecut Farm", description: "The Wednesday note from Bramblecut Farm: what went into the ground, what came out of it, what to cook with this week's crate, and what the weather did to the peppers." };
const modules = import.meta.glob('./posts/*.svelte', { eager: true });

/**
 * A yyyy-mm-dd date as "October 21, 2026"
 * @param {string} date - The post's date
 * @returns {string}
 */
const longDate = (date) => new Date(date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

// A post's slug: its file name less the extension and a leading yyyy-mm-dd- date
function slugOf(fileName) {
  return fileName.replace(/\.[^.]+$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, '');
}

export const posts = Object.entries(modules)
  .map(([file, module]) => {
    const slug = slugOf(file.slice('./posts/'.length));
    const { metadata } = module;
    return { ...metadata, slug, url: `/blog/${slug}/`, published: metadata.date, date: longDate(metadata.date), component: module.default };
  })
  .sort((a, b) => b.published.localeCompare(a.published));

const pageCount = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));

/**
 * The list page url of one page number
 * @param {number} number - 1 for the first page
 * @returns {string}
 */
const listUrl = (number) => (number === 1 ? '/blog/' : `/blog/page/${number}/`);

/**
 * The list pages after the first, as the paged route's entries
 * @returns {{ number: string }[]}
 */
export const laterPages = () => Array.from({ length: pageCount - 1 }, (item, index) => ({ number: String(index + 2) }));

/**
 * One list page's data: its meta, its posts, and the newer and older page
 * @param {number} number - 1 for the first page
 * @returns {object}
 */
export function listPage(number) {
  if (!(number >= 1 && number <= pageCount)) error(404, `No blog page ${number}`);
  return {
    ...LIST,
    posts: posts.slice((number - 1) * POSTS_PER_PAGE, number * POSTS_PER_PAGE),
    paginator: { prev: number > 1 ? listUrl(number - 1) : null, next: number < pageCount ? listUrl(number + 1) : null },
  };
}

/**
 * One post page's data: the post's own title and description as the page meta, and the post
 * @param {string} slug - The post's slug
 * @returns {object}
 */
export function postPage(slug) {
  const post = posts.find((item) => item.slug === slug);
  if (!post) error(404, `No post ${slug}`);
  return { title: post.title, description: post.description, post };
}
