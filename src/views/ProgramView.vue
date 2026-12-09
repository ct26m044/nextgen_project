<script setup lang="ts">
import { computed, useTemplateRef } from 'vue'
import { useConferenceData } from '../composables/useConferenceData'
import { useSessionFilter } from '../composables/useSessionFilter'
import { useListKeyboardNav } from '../composables/useListKeyboardNav'
import SessionCard from '../components/feature/program/SessionCard.vue'

const { sessions, tracks } = useConferenceData()

const {
  selectedLevel,
  selectedTrack,
  selectedDay,
  filteredSessions,
  reset
} = useSessionFilter(sessions)

const sessionList = useTemplateRef<HTMLUListElement>('sessionList')
const { onKeydown } = useListKeyboardNav(sessionList, '[data-session-link]')

const resultText = computed(() => {
  const count = filteredSessions.value.length
  if (count === 0) return 'Keine Sessions gefunden'
  return count === 1 ? '1 Session gefunden' : `${count} Sessions gefunden`
})
</script>

<template>
  <main class="program-page">
    <h1>Konferenzprogramm</h1>
    <p>Alle {{ sessions.length }} Sessions im Überblick</p>

    <div class="filters" role="search" aria-label="Sessions filtern">
      <label for="track">Track:</label>
      <select id="track" v-model="selectedTrack">
        <option value="">Alle Tracks</option>
        <option
          v-for="track in tracks"
          :key="track.id"
          :value="track.id"
        >
          {{ track.name }}
        </option>
      </select>

      <label for="day">Tag:</label>
      <select id="day" v-model="selectedDay">
        <option value="">Alle Tage</option>
        <option value="2026-09-15">15.09.2026</option>
        <option value="2026-09-16">16.09.2026</option>
      </select>

      <label for="level">Level:</label>
      <select id="level" v-model="selectedLevel">
        <option value="">Alle Level</option>
        <option value="Einsteiger">Einsteiger</option>
        <option value="Fortgeschritten">Fortgeschritten</option>
        <option value="Experte">Experte</option>
      </select>

      <button type="button" @click="reset">
        Filter zurücksetzen
      </button>
    </div>

    <p class="result-count" role="status" aria-live="polite" aria-atomic="true">
      {{ resultText }}
    </p>

    <template v-if="filteredSessions.length">
      <p id="session-list-hint" class="keyboard-hint">
        Tipp: Mit <kbd>↑</kbd> / <kbd>↓</kbd> zwischen Sessions wechseln,
        <kbd>Pos1</kbd> / <kbd>Ende</kbd> springen zur ersten bzw. letzten Session.
      </p>

      <ul
        ref="sessionList"
        class="session-list"
        aria-label="Gefilterte Sessions"
        aria-describedby="session-list-hint"
        @keydown="onKeydown"
      >
        <li v-for="session in filteredSessions" :key="session.id">
          <SessionCard :session="session" />
        </li>
      </ul>
    </template>

    <section v-else class="empty" aria-labelledby="empty-title">
      <h2 id="empty-title">Keine passenden Sessions</h2>
      <p>Für diese Filterkombination gibt es keine Sessions.</p>
      <button type="button" @click="reset">Alle Filter zurücksetzen</button>
    </section>
  </main>
</template>

<style scoped>
.program-page {
  min-height: auto;
  max-width: 1000px;
  margin: 0 auto;
}

.filters {
  margin-top: var(--space-stack-lg);
  display: flex;
  align-items: center;
  gap: var(--space-inline-sm);
  flex-wrap: wrap;
}

.filters select,
.filters button {
  padding: var(--space-2);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface);
  color: var(--color-text-primary);
}

.filters button {
  cursor: pointer;
}

.filters select:focus-visible,
.filters button:focus-visible,
.empty button:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}

.keyboard-hint {
  margin-top: var(--space-stack-xs);
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
}

.keyboard-hint kbd {
  padding: 0 var(--space-1);
  border: 1px solid var(--color-border-strong);
  border-radius: 4px;
  font-family: var(--font-family-mono);
}

.session-list {
  display: grid;
  gap: var(--space-stack-md);
  width: 100%;
  margin: var(--space-section-gap) 0 0;
  padding: 0;
  list-style: none;
}

.empty {
  margin-top: var(--space-section-gap);
}

.empty button {
  margin-top: var(--space-stack-sm);
  padding: var(--space-2);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface);
  color: var(--color-text-primary);
  cursor: pointer;
}
</style>