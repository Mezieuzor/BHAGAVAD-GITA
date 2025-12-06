<script>
  let { number, onClick, isSelected } = $props();
  let isHovered = $state(false);
</script>

<button
	type="button"
	class="relative cursor-pointer group outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 rounded-sm transition-all p-4 md:p-6"
  onclick={() => onClick(number)}
  onmouseenter={() => (isHovered = true)}
  onmouseleave={() => (isHovered = false)}
  aria-label="Chapter {number}"
>
	<!-- Added enhanced hover animations with scale and rotate effects -->
  <div
    class={`
			w-28 h-28 md:w-32 md:h-32 lg:w-36 lg:h-36
			transform rotate-45 
			bg-linear-to-br from-amber-50 to-amber-100
			border-4 border-amber-200
			shadow-lg
			overflow-hidden
			transition-all duration-300
				group-hover:shadow-2xl group-hover:border-amber-400
			group-hover:scale-110
			group-focus:scale-110
			${isSelected ? "border-amber-500 shadow-amber-200" : ""}
      	${isHovered ? 'shadow-xl' : 'shadow-lg'}
		`}
  >
    <div class="absolute inset-0 -rotate-45 flex items-center justify-center">
      <img
        src="https://sanskrit.ie/images/gita_book.jpg"
        alt="Chapter {number}"
        		class={`w-full h-full object-cover transition-all duration-300 ${isHovered ? 'opacity-100 scale-105' : 'opacity-80 scale-100'}`}
      />
    </div>
  </div>

  <!-- Chapter Number Overlay with Animation -->
  <div
    class="absolute inset-0 flex items-center justify-center pointer-events-none"
  >
    <div
      class={`
			bg-linear-to-r from-stone-700/90 to-stone-800/90
			text-white font-bold text-xl md:text-2xl
			px-4 py-1 rounded-sm
			shadow-md
			transform transition-all duration-300
			group-hover:from-amber-700/95 group-hover:to-amber-800/95
				group-hover:scale-110 group-hover:-rotate-6
			group-focus:scale-110 group-focus:-rotate-6
			${isHovered ? 'scale-110 -rotate-6' : 'scale-100 rotate-0'}
		`}
    >
      {number}
    </div>
  </div>
</button>

<style>
  :global(.animate-in) {
    animation: fadeInScale 0.6s ease-out;
  }

  @keyframes fadeInScale {
    from {
      opacity: 0;
      	transform: translateY(20px) scale(0.95);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
</style>
