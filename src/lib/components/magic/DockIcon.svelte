<script lang="ts">
	import { motion } from 'motion-sv';
	import type { Snippet } from 'svelte';
	import { cn } from '#lib/utils.ts';

	interface Props {
		magnification?: number;
		distance?: number;
		mouseX?: number;
		class?: string;
		children?: Snippet;
	}

	let {
		magnification = 60,
		distance = 160,
		mouseX = Infinity,
		class: className,
		children
	}: Props = $props();

	const baseWidth = 38;
	const spring = { type: 'spring', mass: 0.1, stiffness: 150, damping: 12 } as const;
	let iconElement = $state<HTMLElement | SVGElement | null>(null);

	const targetWidth = $derived.by(() => {
		if (!iconElement || !Number.isFinite(mouseX) || distance <= 0) return baseWidth;

		const { left, width: currentWidth } = iconElement.getBoundingClientRect();
		const center = left + currentWidth / 2;
		const offset = Math.abs(mouseX - center);
		const proximity = Math.max(0, 1 - offset / distance);

		return baseWidth + proximity * (magnification - baseWidth);
	});
</script>

<motion.div
	bind:ref={iconElement}
	class={cn(
		'flex aspect-square cursor-pointer items-center justify-center rounded-full',
		className
	)}
	initial={false}
	animate={{ width: targetWidth }}
	transition={spring}
>
	{@render children?.()}
</motion.div>
