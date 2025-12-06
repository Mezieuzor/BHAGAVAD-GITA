<script lang="ts">
  import { onMount } from "svelte";

  interface Verse {
    geeta_id?: string;
    shlok_no?: number;
    lyrics: string;
    music?: string;
    id: number;
    text: string;
    translation: string;
  }

  let { chapterNumber, verses, isLoading, onBack, error } = $props();

  let selectedVerse = $state<Verse | null>(null);
  let fontSize = $state(18);
  let isProjectorMode = $state(false);
  let audioRef = $state<HTMLAudioElement | null>(null);

  const handleVerseClick = (verse: Verse) => {
    selectedVerse = verse;
  };

  const closeModal = () => {
    selectedVerse = null;
    if (audioRef) {
      audioRef.pause();
    }
  };

  // Clean up HTML content from API
  const cleanHtml = (html: string): string => {
    if (!html) return "";
    let cleaned = html
      .replace(/\\u([0-9a-fA-F]{4})/g, (_: string, code: string) =>
        String.fromCharCode(parseInt(code, 16))
      )
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/\\"/g, '"')
      .replace(/<\\\/([^>]+)>/g, "</$1>")
      .replace(/\\"([^"]+)\\"/g, '"$1"');
    return cleaned;
  };

  // Extract plain text for display
  const stripHtml = (html: string): string => {
    if (!html) return "";
    const cleaned = cleanHtml(html);
    const tmp = document.createElement("div");
    tmp.innerHTML = cleaned;
    return tmp.textContent || tmp.innerText || "";
  };

  onMount(() => {
    const handleKeydown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      }
    };

    document.addEventListener("keydown", handleKeydown);
    return () => document.removeEventListener("keydown", handleKeydown);
  });
</script>

<div class="w-full animate-fadeIn">
  <!-- Back Button and Chapter Title -->
  <div class="mb-8">
    <button
      onclick={onBack}
      class="mb-4 text-amber-800 hover:text-amber-900 hover:bg-amber-100 px-3 py-2 rounded transition-colors flex items-center gap-1"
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
          d="M15 19l-7-7 7-7"
        />
      </svg>
      Back
    </button>

    <div class="text-center">
      <h2 class="text-3xl md:text-4xl font-serif text-amber-900 tracking-wide">
        CHAPTER {chapterNumber}
      </h2>
      <div
        class="w-48 h-1 bg-linear-to-r from-transparent via-amber-500 to-transparent mx-auto mt-3"
      ></div>
    </div>
  </div>

  <!-- Loading State -->
  {#if isLoading}
    <div class="grid gap-4">
      {#each Array(5) as _, i (i)}
        <div class="h-24 w-full rounded-lg bg-amber-100/50 animate-pulse"></div>
      {/each}
    </div>
  {/if}

  <!-- Error State -->
  {#if error}
    <div class="text-center py-12">
      <p class="text-red-600 text-lg">
        Failed to load verses. Please try again.
      </p>
      <button
        onclick={onBack}
        class="mt-4 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded transition-colors"
      >
        Go Back
      </button>
    </div>
  {/if}

  <!-- Verses List -->
  {#if !isLoading && !error && verses}
    <div class="space-y-4">
      <div class="flex items-center justify-between mb-6 px-2">
        <span class="text-amber-800 font-medium">
          {verses.length} Verse{verses.length !== 1 ? "s" : ""}
        </span>
      </div>

      <div class="grid gap-4">
        {#each verses as verse, index (verse.geeta_id || index)}
          <!-- Changed to button with proper role -->
          <button
            type="button"
            class="
							bg-white/80 backdrop-blur-sm
							border border-amber-200
							rounded-xl p-5 md:p-6
							hover:border-amber-400 hover:shadow-lg
							hover:bg-white
							transition-all duration-300 group
							text-left w-full cursor-pointer
						"
            onclick={() => handleVerseClick(verse as Verse)}
            aria-label="View verse {(verse as Verse).shlok_no || index + 1}"
          >
            <div class="flex items-start gap-4">
              <div
                class="shrink-0 w-12 h-12 bg-linear-to-r from-amber-500 to-amber-600
														rounded-full flex items-center justify-center text-white font-bold
														group-hover:from-amber-600 group-hover:to-amber-700 transition-all"
              >
                {(verse as Verse).shlok_no || index + 1}
              </div>
              <div class="flex-1 min-w-0">
                <p
                  class="text-stone-700 leading-relaxed line-clamp-3 text-sm md:text-base"
                >
                  {stripHtml((verse as Verse).lyrics).substring(0, 300)}...
                </p>
                {#if (verse as Verse).music}
                  <div class="flex items-center gap-2 mt-3 text-amber-600">
                    <svg
                      class="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M15.536 15.464a5 5 0 010-7.07m4.95 4.95a7 7 0 010-9.9m-2.121 2.121a3 3 0 010 4.242m2.828-2.828a5 5 0 010 7.071M5 12a7 7 0 1014 0 7 7 0 01-14 0z"
                      />
                    </svg>
                    <span class="text-sm">Audio available</span>
                  </div>
                {/if}
              </div>
            </div>
          </button>
        {/each}
      </div>
    </div>
  {/if}

  <!-- Verse Modal -->
  {#if selectedVerse}
    <!-- Modal overlay with proper keyboard handling -->
    <div
      role="presentation"
      class={`
				fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn
				${isProjectorMode ? "bg-black" : "bg-black/70 backdrop-blur-sm"}
			`}
      onclick={closeModal}
      onkeydown={(e: KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") {
          closeModal();
        }
      }}
    >
      <div
        class={`
					relative w-full max-h-[90vh] overflow-y-auto
					rounded-2xl shadow-2xl
					${
            isProjectorMode
              ? "max-w-full bg-black text-white"
              : "max-w-3xl bg-linear-to-br from-amber-50 to-white"
          }
				`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabindex="-1"
        onclick={(e: MouseEvent) => e.stopPropagation()}
        onkeydown={(e: KeyboardEvent) => e.stopPropagation()}
      >
        <!-- Modal Header -->
        <div
          class={`sticky top-0 z-10 p-4 border-b flex items-center justify-between
							 ${
                 isProjectorMode
                   ? "bg-black/90 border-gray-800"
                   : "bg-white/90 backdrop-blur border-amber-200"
               }`}
        >
          <div class="flex items-center gap-4">
            <h3
              id="modal-title"
              class={`font-serif text-lg ${isProjectorMode ? "text-amber-400" : "text-amber-800"}`}
            >
              Chapter {chapterNumber}, Verse {selectedVerse.shlok_no}
            </h3>
          </div>
          <div class="flex items-center gap-2">
            <button
              onclick={() => (isProjectorMode = !isProjectorMode)}
              class={`p-2 rounded transition-colors ${isProjectorMode ? "text-white hover:bg-gray-800" : "hover:bg-amber-100"}`}
              aria-label="Toggle projector mode"
              type="button"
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
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </button>
            <button
              onclick={closeModal}
              class={`p-2 rounded transition-colors ${isProjectorMode ? "text-white hover:bg-gray-800" : "hover:bg-amber-100"}`}
              aria-label="Close modal"
              type="button"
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        <!-- Font Size Control -->
        <div
          class={`px-6 py-3 border-b flex items-center gap-4
							 ${isProjectorMode ? "border-gray-800" : "border-amber-100"}`}
        >
          <span
            class={`text-sm ${isProjectorMode ? "text-gray-400" : "text-stone-500"}`}
          >
            Font Size:
          </span>
          <div class="flex items-center gap-3 flex-1 max-w-xs">
            <button
              onclick={() => (fontSize = Math.max(12, fontSize - 2))}
              class={`p-2 rounded border transition-colors ${isProjectorMode ? "border-gray-800 text-white hover:bg-gray-800" : "border-gray-200 hover:bg-gray-100"}`}
              aria-label="Decrease font size"
              type="button"
            >
              <svg
                class="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M20 12H4"
                />
              </svg>
            </button>
            <input
              type="range"
              bind:value={fontSize}
              min="12"
              max="65"
              step="1"
              class="flex-1"
              aria-label="Font size slider"
            />
            <button
              onclick={() => (fontSize = Math.min(65, fontSize + 2))}
              class={`p-2 rounded border transition-colors ${isProjectorMode ? "border-gray-800 text-white hover:bg-gray-800" : "border-gray-200 hover:bg-gray-100"}`}
              aria-label="Increase font size"
              type="button"
            >
              <svg
                class="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 4v16m8-8H4"
                />
              </svg>
            </button>
            <span
              class={`text-sm min-w-10 ${isProjectorMode ? "text-gray-400" : "text-stone-500"}`}
            >
              {fontSize}px
            </span>
          </div>
        </div>

        <!-- Verse Content -->
        <div class="p-6 md:p-8">
          <div
            class={`leading-relaxed ${isProjectorMode ? "text-white" : "text-stone-700"}`}
            style="font-size: {fontSize}px"
          >
            {@html cleanHtml(selectedVerse.lyrics)}
          </div>
        </div>

        <!-- Audio Player -->
        {#if selectedVerse.music}
          <div
            class={`sticky bottom-0 p-4 border-t
								 ${
                   isProjectorMode
                     ? "bg-black/90 border-gray-800"
                     : "bg-white/90 backdrop-blur border-amber-200"
                 }`}
          >
            <audio
              bind:this={audioRef}
              controls
              class="w-full"
              src="https://sanskrit.ie/{selectedVerse.music}"
            >
              Your browser does not support the audio element.
            </audio>
          </div>
        {/if}
      </div>
    </div>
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
    animation: fadeIn 0.3s ease-out;
  }
</style>
