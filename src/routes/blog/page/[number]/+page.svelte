<script>
  import BlogList from '#lib/BlogList.svelte';

  let { data } = $props();
</script>

<BlogList {data} />
