import { error } from '@sveltejs/kit';
import type { Component } from 'svelte';
import type { Post } from '#lib/types.ts';
import type { PageLoad } from './$types';

const posts = import.meta.glob<{ default: Component; metadata: Omit<Post, 'slug'> }>(
	'/src/content/*.md'
);

export const load: PageLoad = async ({ params }) => {
	const loadPost = posts[`/src/content/${params.slug}.md`];
	if (!loadPost) error(404, `Could not find ${params.slug}`);

	const { default: content, metadata: meta } = await loadPost();
	return { content, meta };
};
