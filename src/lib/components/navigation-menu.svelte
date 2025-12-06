<script lang="ts">
  let mobileMenuOpen = $state(false);
  let activeDropdown = $state<number | null>(null);
  let searchOpen = $state(false);

  interface MenuItem {
    label: string;
    hasDropdown: boolean;
    active?: boolean;
    items?: string[];
  }

  const menuItems: MenuItem[] = [
    {
      label: "ĀYURVEDA",
      hasDropdown: true,
      items: ["Introduction", "Principles", "Treatments"],
    },
    {
      label: "YOGASŪTRAS",
      hasDropdown: true,
      items: ["Chapter 1", "Chapter 2", "Chapter 3", "Chapter 4"],
    },
    {
      label: "BHAGAVAD GĪTĀ",
      hasDropdown: false,
      active: true,
    },
    {
      label: "UPANIṢADS",
      hasDropdown: true,
      items: ["Īśa", "Kena", "Kaṭha", "Praśna"],
    },
    {
      label: "SANSKRIT",
      hasDropdown: true,
      items: ["Alphabet", "Grammar", "Vocabulary"],
    },
    {
      label: "CONTACT US",
      hasDropdown: false,
    },
  ];

  function toggleMobileMenu() {
    mobileMenuOpen = !mobileMenuOpen;
  }

  function toggleSearch() {
    searchOpen = !searchOpen;
  }

  function handleDropdown(index: number) {
    activeDropdown = activeDropdown === index ? null : index;
  }

  function handleImageError(event: Event) {
    const target = event.target as HTMLImageElement;
    target.style.display = "none";
  }
</script>

<nav class="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
  <div class="max-w-7xl mx-auto px-4">
    <div class="flex items-center justify-between h-16 md:h-20">
      <!-- Logo -->
      <div class="shrink-0">
        <img
          src="https://sanskrit.ie/images/logo.png"
          alt="Sanskrit.ie"
          class="h-10 md:h-12 w-auto"
          onerror={handleImageError}
        />
      </div>

      <!-- Desktop Menu -->
      <div class="hidden lg:flex items-center space-x-1">
        <!-- Search Icon -->
        <button
          onclick={toggleSearch}
          class="p-2 text-gray-600 hover:text-gray-900 transition-colors"
          aria-label="Search"
        >
          <svg
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </button>

        <!-- Menu Items -->
        {#each menuItems as item, index (index)}
          <div
            class="relative"
            onmouseenter={() => item.hasDropdown && (activeDropdown = index)}
            onmouseleave={() => (activeDropdown = null)}
            role="button"
            tabindex="0"
          >
            <button
              class={`
								flex items-center gap-1 px-4 py-2
								text-sm tracking-wide font-medium
								transition-colors duration-200
								${item.active ? "text-gray-900" : "text-gray-600 hover:text-gray-900"}
							`}
            >
              {item.label}
              {#if item.hasDropdown}
                <svg
                  class={`w-4 h-4 transition-transform duration-200 ${activeDropdown === index ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 14l-7 7m0 0l-7-7m7 7V3"
                  />
                </svg>
              {/if}
            </button>

            <!-- Active indicator dot -->
            {#if item.active}
              <div
                class="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-gray-400 rounded-full"
              ></div>
            {/if}

            <!-- Dropdown -->
            {#if item.hasDropdown && activeDropdown === index}
              <div
                class="absolute top-full left-0 mt-1 bg-white shadow-lg rounded-md border border-gray-100 py-2 min-w-[180px] animate-slideDown"
              >
                {#each item.items || [] as subItem (subItem)}
                  <a
                    href="/"
                    class="block px-4 py-2 text-sm text-gray-600 hover:bg-amber-50 hover:text-amber-800 transition-colors"
                  >
                    {subItem}
                  </a>
                {/each}
              </div>
            {/if}
          </div>
        {/each}
      </div>

      <!-- Mobile Menu Button -->
      <button
        onclick={toggleMobileMenu}
        class="lg:hidden p-2 text-gray-600 hover:text-gray-900"
        aria-label="Toggle menu"
      >
        {#if mobileMenuOpen}
          <svg
            class="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12M4 18h16"
            />
          </svg>
        {:else}
          <svg
            class="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        {/if}
      </button>
    </div>

    <!-- Search Bar (Desktop) -->
    {#if searchOpen}
      <div class="pb-4 animate-slideDown">
        <div class="relative max-w-md mx-auto">
          <input
            type="text"
            placeholder="Search..."
            class="w-full px-4 py-2 pr-10 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
          />
          <svg
            class="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>
    {/if}
  </div>

  <!-- Mobile Menu -->
  {#if mobileMenuOpen}
    <div
      class="lg:hidden overflow-hidden bg-white border-t border-gray-100 animate-slideDown"
    >
      <div class="px-4 py-4 space-y-1">
        <!-- Mobile Search -->
        <div class="relative mb-4">
          <input
            type="text"
            placeholder="Search..."
            class="w-full px-4 py-2 pr-10 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <svg
            class="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        {#each menuItems as item, index (index)}
          <div>
            <button
              onclick={() => item.hasDropdown && handleDropdown(index)}
              class={`
								w-full flex items-center justify-between px-4 py-3
								text-sm tracking-wide font-medium rounded-lg
								${item.active ? "bg-amber-50 text-amber-800" : "text-gray-600 hover:bg-gray-50"}
							`}
            >
              {item.label}
              {#if item.hasDropdown}
                <svg
                  class={`w-4 h-4 transition-transform duration-200 ${activeDropdown === index ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 14l-7 7m0 0l-7-7m7 7V3"
                  />
                </svg>
              {/if}
            </button>

            <!-- Mobile Dropdown -->
            {#if item.hasDropdown && activeDropdown === index}
              <div class="pl-6 py-2 space-y-1 animate-slideDown">
                {#each item.items || [] as subItem (subItem)}
                  <a
                    href="/"
                    class="block px-4 py-2 text-sm text-gray-500 hover:text-amber-800 transition-colors"
                  >
                    {subItem}
                  </a>
                {/each}
              </div>
            {/if}
          </div>
        {/each}
      </div>
    </div>
  {/if}

  <!-- Golden line at bottom -->
  <div
    class="h-0.5 bg-linear-to-r from-amber-200 via-amber-400 to-amber-200"
  ></div>
</nav>

<style>
  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  :global(.animate-slideDown) {
    animation: slideDown 0.15s ease-out;
  }
</style>