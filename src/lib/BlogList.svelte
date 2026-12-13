<script>
  import { asset, resolve } from '$app/paths';

  let { data } = $props();
</script>

<main id="main">
    <section class="page-hero" aria-labelledby="page-title">
      <div class="wrap">
        <div>
          <p class="kicker">Farm notes · Every Wednesday since 2013</p>
          <h1 id="page-title">Notes from the rows, written after chores.</h1>
          <p class="lede">The Wednesday note goes out the night before every pickup: what went into the ground, what came out of it, what to cook with the crate, and what the weather did to the peppers. These are the ones members asked us to keep.</p>
        </div>
        <p class="stamp stamp--round">Written<strong>Wed.</strong>packed Thurs.</p>
      </div>
    </section>

    <section class="section band" aria-label="Latest farm notes">
      <div class="wrap">
        <div class="post-list">
          {#each data.posts as post}
            <article class="post-card">
              <div class="packet">
                <div class="packet__top"><span>Farm note</span><span class="reg" aria-hidden="true"></span></div>
                <div class="packet__art"><img src="{asset('assets/' + post.cover)}" alt="{post.alt}" width="200" height="200" loading="lazy"></div>
                <h2 class="packet__name"><a href="{resolve(post.url)}">{post.title}</a></h2>
                <p class="post-card__excerpt">{post.description}</p>
                <p class="post-card__by"><span>Bramblecut Farm</span><span class="post-date">{post.date}</span></p>
                <div class="packet__ink" aria-hidden="true"><i></i><i></i><i></i></div>
              </div>
            </article>
          {/each}
        </div>

        <nav class="pagination" aria-label="Blog pages">
          {#if data.paginator.prev}<a class="pagination__step" href="{resolve(data.paginator.prev)}">&larr; Newer notes</a>{/if}
          {#if data.paginator.next}<a class="pagination__step" href="{resolve(data.paginator.next)}">Older notes &rarr;</a>{/if}
        </nav>
      </div>
    </section>
  </main>
