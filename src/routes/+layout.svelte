<script lang="ts">
	import Navbar from '#lib/components/portfolio/Navbar.svelte';
	import './layout.css';
	import { ModeWatcher, setMode } from 'mode-watcher';
	interface Props {
		children?: import('svelte').Snippet;
	}

	let { children }: Props = $props();
	setMode('dark');
</script>

<ModeWatcher />
<div
	class="bg-background relative mx-auto min-h-screen max-w-2xl px-6 py-12 font-sans antialiased sm:py-24"
>
	{@render children?.()}
	<Navbar />
</div>
