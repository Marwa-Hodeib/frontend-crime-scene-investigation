import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section
      class="flex min-h-[80vh] flex-col items-center justify-center px-6 py-16 text-center"
    >
      <!-- Caution Badge -->
      <div
        class="mb-6 inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-yellow-400/10 px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-widest text-yellow-400"
      >
        <span>⚠</span>
        <span>Error 404 // Evidence Missing</span>
      </div>

      <!-- Display Heading (Unbounded) -->
      <h1
        class="font-display text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl"
      >
        Crime Scene Wiped.
      </h1>

      <!-- Body Copy (DM Sans) -->
      <p class="mt-4 max-w-md text-base leading-relaxed text-slate-400">
        The route you’re investigating doesn’t exist, was moved, or was cleaned
        up before you arrived.
      </p>

      <!-- Terminal Diagnostic Box (JetBrains Mono) -->
      <div
        class="mt-8 w-full max-w-md rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-left font-mono text-xs text-slate-300"
      >
        <div
          class="flex items-center justify-between border-b border-slate-800 pb-2 text-slate-500"
        >
          <span>CASE_LOG.TXT</span>
          <span class="text-yellow-400">STATUS: 404</span>
        </div>
        <p class="mt-3 text-slate-400">
          &gt; Trace failed: no matching route handler found.<br />
          &gt; Recommendation: return to headquarters.
        </p>
      </div>

      <!-- Primary CTA -->
      <a
        routerLink="/"
        class="mt-8 inline-flex items-center gap-2 rounded-lg bg-yellow-400 px-5 py-2.5 font-sans text-sm font-semibold text-slate-950 shadow-lg shadow-yellow-400/10 transition hover:bg-yellow-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D12]"
      >
        <span>← Back to Case Files</span>
      </a>
    </section>
  `,
})
export class NotFoundComponent {}
