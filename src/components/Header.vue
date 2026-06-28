<template>
  <header
    class="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 text-white px-6 py-3.5 flex items-center justify-between shadow-lg"
  >
    <div class="flex items-center gap-3">
      <div class="bg-white/20 rounded-lg p-1.5">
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
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      </div>
      <div>
        <h1 class="text-base font-bold leading-none">Vue App</h1>
      </div>
    </div>
    <div class="flex items-center gap-2">
      <span class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
    </div>
  </header>
</template>
