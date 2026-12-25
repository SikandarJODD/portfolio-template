import type { Post } from '#lib/types.ts';

const metadataByPath = import.meta.glob<Omit<Post, 'slug'> | undefined>('/src/content/*.md', {
	eager: true,
	query: '?metadata',
	import: 'default'
});

export function GET() {
	const posts: Post[] = [];

	for (const [path, metadata] of Object.entries(metadataByPath)) {
		const slug = path.split('/').at(-1)?.slice(0, -'.md'.length);
		if (slug && metadata?.published) posts.push({ ...metadata, slug });
	}

	posts.sort((first, second) => new Date(second.date).getTime() - new Date(first.date).getTime());

	return Response.json(posts);
}
