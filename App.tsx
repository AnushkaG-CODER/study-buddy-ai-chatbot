@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@400;500;600;700&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Outfit", sans-serif;
}

@layer base {
  * {
    @apply border-slate-200;
  }
  body {
    @apply bg-slate-50 text-slate-900;
    font-feature-settings: "cv02", "cv03", "cv04", "cv11";
  }
}

/* Hide scrollbar for Chrome, Safari and Opera */
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}

/* Hide scrollbar for IE, Edge and Firefox */
.scrollbar-hide {
  -ms-overflow-style: none;  /* IE and Edge */
  scrollbar-width: none;  /* Firefox */
}

.prose pre {
  @apply bg-slate-900 text-slate-50 p-4 rounded-xl my-4 overflow-x-auto;
}

.prose code {
  @apply bg-slate-100 text-indigo-600 px-1 py-0.5 rounded font-mono text-[0.9em];
}

.prose p {
  @apply mb-4 last:mb-0;
}

.prose ul {
  @apply list-disc pl-5 mb-4 space-y-1;
}

.prose ol {
  @apply list-decimal pl-5 mb-4 space-y-1;
}
