<script setup lang="ts">
import { useConferenceData } from '../composables/useConferenceData'

const { conference, sessions, speakers, tracks } = useConferenceData()

const firstDay = new Date(conference.dates[0])
const lastDay = new Date(conference.dates[conference.dates.length - 1])
const dateRange = new Intl.DateTimeFormat('de-AT', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: conference.timezone
}).formatRange(firstDay, lastDay)

const stats = [
  { value: sessions.length, label: 'Sessions' },
  { value: speakers.length, label: 'Speaker' },
  { value: tracks.length, label: 'Tracks' }
]
</script>

<template>
  <main class="home-page">
    <section class="hero" aria-labelledby="hero-title">
      <p class="hero__eyebrow">{{ dateRange }} · {{ conference.location }}</p>
      <h1 id="hero-title" class="hero__title">{{ conference.name }}</h1>
      <p class="hero__tagline">{{ conference.tagline }}</p>
      <div class="hero__actions">
        <RouterLink to="/program" class="button button--primary">Programm ansehen</RouterLink>
        <RouterLink to="/my-program" class="button button--secondary">Mein Programm</RouterLink>
      </div>
    </section>

    <section aria-labelledby="stats-title">
      <h2 id="stats-title" class="visually-hidden">Die Konferenz in Zahlen</h2>
      <ul class="stats">
        <li v-for="stat in stats" :key="stat.label" class="stat">
          <span class="stat__value">{{ stat.value }}</span>
          <span class="stat__label">{{ stat.label }}</span>
        </li>
      </ul>
    </section>
  </main>
</template>

<style scoped>
.home-page {
  min-height: auto;
  max-width: 1000px;
  margin: 0 auto;
  align-items: stretch;
  justify-content: flex-start;
  gap: var(--space-section-gap);
  padding-block: var(--space-section-gap);
  text-align: left;
}

/* Hero */
.hero {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: var(--space-stack-md);
  padding: var(--space-16) var(--space-12);
  border-radius: 16px;
  background:
    radial-gradient(circle at 85% 15%, rgb(6 182 212 / 35%), transparent 45%),
    radial-gradient(circle at 100% 100%, rgb(37 99 235 / 45%), transparent 55%),
    var(--color-primitive-navy-900);
  color: var(--color-text-inverse);
}

.hero__eyebrow {
  color: var(--color-accent);
  font-family: var(--text-label-font-family);
  font-size: var(--text-label-font-size);
  font-weight: var(--font-weight-semibold);
  letter-spacing: var(--letter-spacing-wide);
  text-transform: uppercase;
}

.hero__title {
  color: var(--color-text-inverse);
}

.hero__tagline {
  max-width: 36ch;
  color: var(--color-primitive-gray-200);
  font-size: var(--font-size-xl);
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-inline-md);
  margin-top: var(--space-stack-sm);
}

/* Buttons */
.button {
  padding: var(--space-3) var(--space-6);
  border: 2px solid transparent;
  border-radius: 8px;
  font-family: var(--text-button-font-family);
  font-size: var(--text-button-font-size);
  font-weight: var(--text-button-font-weight);
  line-height: var(--text-button-line-height);
  text-decoration: none;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.button--primary {
  background: var(--color-action-primary);
  color: var(--color-action-primary-text);
}

.button--primary:hover {
  background: var(--color-action-primary-hover);
}

.button--secondary {
  border-color: var(--color-accent);
  color: var(--color-text-inverse);
}

.button--secondary:hover {
  background: rgb(6 182 212 / 15%);
}

.button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
}

/* Stat tiles */
.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: var(--space-6);
  margin: 0;
  padding: 0;
  list-style: none;
}

.stat {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  padding: var(--space-card-padding);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  background: var(--color-surface);
  overflow: hidden;
}

.stat::before {
  content: '';
  position: absolute;
  inset: 0 0 auto;
  height: 4px;
  background: linear-gradient(90deg, var(--color-action-primary), var(--color-accent));
}

.stat__value {
  color: var(--color-text-primary);
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
  letter-spacing: var(--letter-spacing-tight);
}

.stat__label {
  color: var(--color-text-secondary);
  font-family: var(--text-label-font-family);
  font-size: var(--text-label-font-size);
  font-weight: var(--text-label-font-weight);
}

@media (max-width: 600px) {
  .hero {
    padding: var(--space-10) var(--space-6);
  }

  .hero__title {
    font-size: var(--text-h1-font-size);
  }
}
</style>
