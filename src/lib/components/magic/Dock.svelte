<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '#lib/utils.ts';

	const alignment = {
		top: 'items-start',
		middle: 'items-center',
		bottom: 'items-end'
	};

	interface DockItemProps {
		mouseX: number;
		magnification: number;
		distance: number;
	}

	interface Props {
		class?: string;
		magnification?: number;
		distance?: number;
		direction?: keyof typeof alignment;
		children?: Snippet<[DockItemProps]>;
	}

	let {
		class: className,
		magnification = 60,
		distance = 140,
		direction = 'middle',
		children
	}: Props = $props();

	let mouseX = $state(Infinity);

	function handlePointerMove(event: PointerEvent) {
		if (event.pointerType !== 'touch') mouseX = event.clientX;
	}

	function resetPointer() {
		mouseX = Infinity;
	}
</script>

<!-- svelte-ignore a11y_no_static_element_interactions (Pointer events only affect magnification.) -->
<div
	class={cn(
		'mx-auto mt-8 flex h-[58px] w-max gap-2 rounded-2xl border p-2 backdrop-blur-md supports-backdrop-blur:bg-white/10 supports-backdrop-blur:dark:bg-black/10',
		alignment[direction],
		className
	)}
	onpointermove={handlePointerMove}
	onpointerleave={resetPointer}
	onpointercancel={resetPointer}
>
	{#if children}
		{@render children({ mouseX, magnification, distance })}
	{:else}
		Default
	{/if}
</div>
