<script lang="ts">
	import * as Avatar from '#lib/components/ui/avatar/index.ts';
	import { Badge } from '#lib/components/ui/badge/index.ts';
	import { cn } from '#lib/utils.ts';
	import { ChevronRight } from '@lucide/svelte';
	import { quartOut } from 'svelte/easing';
	import { slide } from 'svelte/transition';
	interface Props {
		logoUrl?: string;
		company?: string;
		title?: string;
		subtitle?: string;
		href?: string;
		badges?: string[];
		description?: string;
		start?: string;
		end?: string;
	}

	let {
		logoUrl = '',
		company = '',
		title = '',
		subtitle = '',
		href = '',
		badges = [''],
		description = '',
		start = '',
		end = ''
	}: Props = $props();
	let isExpanded = $state(false);

	let handleClick = (e: MouseEvent) => {
		if (description) {
			e.preventDefault();
			isExpanded = !isExpanded;
		}
	};
</script>

<a href={href || '#'} onclick={handleClick}>
	<div class="bg-card text-card-foreground flex rounded-lg">
		<div class="flex-none">
			<Avatar.Root class="bg-muted-background dark:bg-foreground m-auto size-12 border">
				<Avatar.Image src={logoUrl} alt={company} class="object-contain" />
				<Avatar.Fallback>{company[0]}</Avatar.Fallback>
			</Avatar.Root>
		</div>
		<div class="group ml-4 flex-grow flex-col items-center">
			<div class="flex flex-col">
				<div class="flex items-center justify-between gap-x-2 text-base">
					<h3
						class="inline-flex items-center justify-center text-xs leading-none font-semibold sm:text-sm"
					>
						{company}
						{#if badges?.length > 0 && badges[0] !== ''}
							<span class="inline-flex gap-x-1">
								{#each badges as badge, index}
									<Badge variant="secondary" class="align-middle text-xs" key={index}>
										{badge}
									</Badge>
								{/each}
							</span>
						{/if}
						<ChevronRight
							class={cn(
								'size-4 translate-x-0 transform opacity-0 transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:opacity-100',
								isExpanded ? 'rotate-90' : 'rotate-0'
							)}
						/>
					</h3>
					<div class="text-muted-foreground text-right text-xs tabular-nums sm:text-sm">
						{start} - {end || 'Present'}
					</div>
				</div>
				{#if title}
					<div class="font-sans text-xs">{title}</div>
				{/if}
			</div>
			{#if description}
				{#if isExpanded}
					<div
						class="mt-2 text-xs sm:text-sm"
						transition:slide={{
							duration: 700,
							easing: quartOut
						}}
					>
						{description}
					</div>
				{/if}
			{/if}
		</div>
	</div>
</a>
