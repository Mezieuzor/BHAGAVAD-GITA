<script>
	let { onclick } = $props();
</script>

<button
	{onclick}
	class="fixed bottom-6 right-6 z-50 w-12 h-12 bg-amber-600 hover:bg-amber-700 
	         text-white rounded-full shadow-lg flex items-center justify-center
	         transition-colors animate-scaleIn"
	aria-label="Scroll to top"
>
	<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
		<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
	</svg>
</button>

<style>
	@keyframes scaleIn {
		from {
			opacity: 0;
			transform: scale(0.8);
		}
		to {
			opacity: 1;
			transform: scale(1);
		}
	}
	
	:global(.animate-scaleIn) {
		animation: scaleIn 0.3s ease-out;
	}
</style>
