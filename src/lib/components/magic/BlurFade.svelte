<script lang="ts">
	import { AnimatePresence, motion, type MotionProps } from 'motion-sv';
	import type { Snippet } from 'svelte';
	import { cn } from '#lib/utils.ts';

	interface Props {
		duration?: number;
		delay?: number;
		yOffset?: number;
		inViewMargin?: NonNullable<MotionProps['inViewOptions']>['margin'];
		blur?: string;
		id?: string;
		once?: boolean;
		class?: string;
		children?: Snippet;
	}

	let {
		duration = 0.4,
		delay = 0,
		yOffset = 8,
		inViewMargin = '-20px',
		blur = '2px',
		id,
		once = true,
		class: className,
		children
	}: Props = $props();

	const variants = $derived({
		hidden: { opacity: 0, y: yOffset, filter: `blur(${blur})` },
		visible: { opacity: 1, y: 0, filter: 'blur(0px)' }
	});
</script>

<AnimatePresence>
	{#key id}
		<motion.div
			class={cn(className)}
			initial="hidden"
			animate="hidden"
			whileInView="visible"
			exit="hidden"
			{variants}
			inViewOptions={{ margin: inViewMargin, once }}
			transition={{ delay: 0.04 + delay, duration, ease: 'easeOut' }}
		>
			{#if children}
				{@render children()}
			{:else}
				Default
			{/if}
		</motion.div>
	{/key}
</AnimatePresence>
