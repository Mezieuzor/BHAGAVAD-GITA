<script lang="ts">
  import { onMount } from "svelte";
  import NavigationMenu from "$lib/components/navigation-menu.svelte";
  import ChapterCard from "$lib/components/chapter-card.svelte";
  import VerseViewer from "$lib/components/verse-viewer.svelte";
  import ScrollToTop from "$lib/components/scroll-to-top.svelte";

  const TOTAL_CHAPTERS = 18;

  // Add proper types
  interface Verse {
    [key: string]: any; // Adjust based on your actual verse structure
  }

  let selectedChapter = $state<number | null>(null);
  let verses = $state<Verse[]>([]);
  let isLoading = $state(false);
  let error = $state<string | null>(null);
  let scrollToTopVisible = $state(false);

  const fetchChapterVerses = async (chapterNum: number) => {
    isLoading = true;
    error = null;
    verses = [];

    try {
      console.log(`Fetching chapter ${chapterNum}...`);

      // Use local API proxy to avoid CORS issues
      const response = await fetch(`/api/geeta?q=${chapterNum}`, {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      });

      console.log("Response status:", response.status);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("Received data:", data);

      if (data.data && Array.isArray(data.data)) {
        verses = data.data;
        console.log(`Loaded ${verses.length} verses`);
      } else if (Array.isArray(data)) {
        // Sometimes API might return array directly
        verses = data;
        console.log(`Loaded ${verses.length} verses (direct array)`);
      } else {
        throw new Error("Invalid data format received from API");
      }

      if (verses.length === 0) {
        error = "No verses found for this chapter";
      }
    } catch (err) {
      console.error("Error fetching verses:", err);
      error = `Failed to fetch verses: ${err instanceof Error ? err.message : String(err)}`;
      verses = [];
    } finally {
      isLoading = false;
    }
  };

  const handleChapterSelect = (chapterNum: number) => {
    selectedChapter = chapterNum;
    fetchChapterVerses(chapterNum);
  };

  const handleBack = () => {
    selectedChapter = null;
    verses = [];
    error = null;
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  onMount(() => {
    const handleScroll = () => {
      scrollToTopVisible = window.pageYOffset > 300;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  });
</script>

<div class="min-h-screen bg-linear-to-b from-amber-50 via-amber-50 to-stone-50">
  <NavigationMenu />

  {#if !selectedChapter}
    <!-- Hero Section with Background Image -->
    <div
      class="relative w-full min-h-screen md:min-h-[70vh] flex flex-col items-center justify-center overflow-hidden"
    >
      <!-- Background Image Layer -->
      <div
        class="absolute inset-0 opacity-60"
        style="background-image: url('https://images.unsplash.com/photo-1532374088144-c7d0a054a828?w=1920&h=800&fit=crop'); background-size: cover; background-position: center; background-attachment: fixed;"
      ></div>

      <!-- Overlay Gradient -->
      <div
        class="absolute inset-0 bg-linear-to-b from-amber-50/50 via-amber-100/70 to-amber-100/90"
      ></div>

      <!-- Decorative Top Element -->
      <div
        class="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-stone-100/40 to-transparent"
      ></div>

      <!-- Main Title -->
      <div class="relative z-10 text-center px-4 mb-8">
        <h1
          class="text-5xl md:text-7xl lg:text-8xl font-serif tracking-[0.2em] text-stone-800"
          style="text-shadow: 2px 2px 8px rgba(0,0,0,0.15); letter-spacing: 0.2em;"
        >
          BHAGAVAD GITA
        </h1>
        <div
          class="w-24 h-0.5 bg-linear-to-r from-transparent via-stone-600 to-transparent mx-auto mt-6"
        ></div>
      </div>

      <!-- Book Image -->
      <div class="relative z-10">
        <img
          src="https://sanskrit.ie/images/gita_open.png"
          alt="Bhagavad Gita"
          class="w-56 md:w-80 lg:w-96 drop-shadow-2xl"
        />
      </div>

      <!-- Decorative Bottom Divider -->
      <div
        class="absolute inset-x-0 bottom-0 h-12 bg-linear-to-t from-stone-100 to-transparent"
      ></div>
    </div>

    <!-- Main Content Section -->
    <div class="relative z-10 px-4 py-16 md:py-20 bg-stone-100">
      <!-- Section Title -->
      <div class="text-center mb-16">
        <div class="inline-block">
          <h2
            class="text-3xl md:text-4xl font-serif text-rose-800 tracking-widest"
          >
            GITA CHAPTERS
          </h2>
          <div
            class="w-32 h-1 bg-linear-to-r from-rose-200 via-rose-600 to-rose-200 mx-auto mt-4"
          ></div>
        </div>
      </div>

      <!-- Chapter Cards Grid - 4 columns responsive -->
      <div class="max-w-7xl mx-auto">
        <div
          class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-10 px-2"
        >
          {#each Array(TOTAL_CHAPTERS) as _, index (index + 1)}
            <div class="flex justify-center">
              <ChapterCard
                number={index + 1}
                onClick={() => handleChapterSelect(index + 1)}
                isSelected={selectedChapter === index + 1}
              />
            </div>
          {/each}
        </div>
      </div>
    </div>
  {:else}
    <!-- Verse Viewer -->
    <div
      class="px-4 py-12 max-w-7xl mx-auto bg-linear-to-b from-amber-50 via-amber-50 to-stone-50 min-h-screen"
    >
      <VerseViewer
        chapterNumber={selectedChapter}
        {verses}
        {isLoading}
        {error}
        onBack={handleBack}
      />
    </div>
  {/if}

  <!-- Loading Overlay -->
  {#if isLoading && selectedChapter}
    <div
      class="fixed inset-0 bg-amber-50/80 backdrop-blur-sm z-40 flex items-center justify-center"
    >
      <div class="text-center">
        <div
          class="w-12 h-12 border-4 border-amber-200 border-t-amber-600 rounded-full animate-spin mx-auto"
        ></div>
        <p class="mt-4 text-amber-800 font-serif text-lg">
          Loading Chapter {selectedChapter}...
        </p>
      </div>
    </div>
  {/if}

  <!-- Footer -->
  <footer class="bg-linear-to-r from-stone-800 to-stone-900 text-white py-10">
    <div class="max-w-7xl mx-auto px-4">
      <!-- Social Links -->
      <div class="flex justify-center gap-6 mb-6">
        <a
          href="https://www.facebook.com/rutger.kortenhorst"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path
              d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"
            />
          </svg>
        </a>
        <a
          href="https://twitter.com/RutgerSanskrit"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Twitter"
          class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path
              d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"
            />
          </svg>
        </a>
        <a
          href="https://www.youtube.com/channel/UCfORACtw16NKTrAG7ThVAjw"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="YouTube"
          class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path
              d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"
            />
          </svg>
        </a>
      </div>

      <!-- Logo/Brand -->
      <div class="flex justify-center mb-4">
        <img
          src="https://sanskrit.ie/android-chrome-192x192.png"
          alt="Sanskrit Studies"
          class="h-8 opacity-90"
        />
      </div>

      <!-- Copyright -->
      <div class="text-center border-t border-stone-700 pt-6">
        <p class="text-stone-300 text-sm mb-1">WELLBEING ~ SVASTI</p>
        <p class="text-stone-400 text-xs">
          ©{new Date().getFullYear()} Rutger Kortenhorst. All Rights Reserved
        </p>
        <p class="text-stone-500 text-xs mt-2">
          Design and Developed by <a
            href="https://burningdesireinclusive.com"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-stone-300 transition-colors"
            >Burning Desire Inclusive</a
          >
        </p>
      </div>
    </div>
  </footer>

  <!-- Scroll to Top Button -->
  {#if scrollToTopVisible}
    <ScrollToTop onclick={scrollToTop} />
  {/if}
</div>

<style>
  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  :global(.animate-fadeIn) {
    animation: fadeIn 0.8s ease-out;
  }
</style>
