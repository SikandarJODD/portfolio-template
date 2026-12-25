<script>
	import Navbar from '#lib/components/portfolio/Navbar.svelte';
	import '../app.css';
	import { ModeWatcher, setMode } from 'mode-watcher';
	setMode('dark');
</script>

<ModeWatcher />
<div
	class="bg-background relative mx-auto min-h-screen max-w-2xl px-6 py-12 font-sans antialiased sm:py-24"
>
	<slot></slot>
	<Navbar />
</div>
