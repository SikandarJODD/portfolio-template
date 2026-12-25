import type { Post } from '#lib/types.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ fetch }) => {
	const response = await fetch('api/content');
	const posts: Post[] = await response.json();
	return { posts };
};
