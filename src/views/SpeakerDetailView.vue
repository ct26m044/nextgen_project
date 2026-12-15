<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useConferenceData } from '../composables/useConferenceData'

const route = useRoute()
const router = useRouter()
const { getSpeaker, getSpeakerSessions } = useConferenceData()

const goBack = (): void => {
  if (router.options.history.state.back) {
    router.back()
  } else {
    void router.push({ name: 'program' })
  }
}

const speaker = computed(() => {
  return getSpeaker(route.params.id as string)
})

const speakerSessions = computed(() => {
  if (!speaker.value) return []
  return getSpeakerSessions(speaker.value.id)
})
</script>

<template>
  <main v-if="speaker" class="speaker-page">
    <button type="button" class="back-button" @click="goBack">← Zurück</button>

    <h1>{{ speaker.name }}</h1>

    <p>{{ speaker.title }} – {{ speaker.company }}</p>

    <section class="speaker-section" aria-labelledby="bio-heading">
      <h2 id="bio-heading">Biografie</h2>
      <p>{{ speaker.bio }}</p>
    </section>

    <section class="speaker-section" aria-labelledby="sessions-heading">
      <h2 id="sessions-heading">Sessions</h2>

      <ul role="list">
        <li v-for="session in speakerSessions" :key="session.id">
          <RouterLink class="session-link" :to="'/sessions/' + session.id">
            {{ session.title }}
            <span class="session-link__arrow" aria-hidden="true">→</span>
          </RouterLink>
        </li>
      </ul>
    </section>
  </main>

  <main v-else>
    <button type="button" class="back-button" @click="goBack">← Zurück</button>
    <h1>Speaker nicht gefunden</h1>
  </main>
</template>

<style scoped>
.speaker-page {
  min-height: auto;
  max-width: 900px;
  margin: 0 auto;
  align-items: flex-start;
  text-align: left;
}

/* Same look as the back link on the session detail page */
.back-button {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: var(--space-inline-xs);
  padding: var(--space-2) var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface);
  color: var(--color-text-primary);
  font-family: var(--text-label-font-family);
  font-size: var(--text-label-font-size);
  font-weight: var(--text-label-font-weight);
  line-height: var(--text-label-line-height);
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.back-button:hover {
  background: var(--color-surface-muted);
  border-color: var(--color-border-strong);
}

.back-button:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}

.speaker-section {
  display: flex;
  flex-direction: column;
  gap: var(--space-stack-xs);
  margin-top: var(--space-stack-lg);
}

.speaker-section h2 {
  margin: 0;
}

ul {
  display: flex;
  flex-direction: column;
  gap: var(--space-stack-sm);
  margin: 0;
  padding-left: 0;
  list-style: none;
}

.session-link {
  border-radius: 2px;
  color: var(--color-text-primary);
  font-family: var(--text-body-font-family);
  font-size: var(--text-body-font-size);
  font-weight: var(--font-weight-medium);
  line-height: var(--text-body-line-height);
  text-decoration: none;
  transition: color 0.15s ease;
}

.session-link:hover {
  color: var(--color-action-primary);
}

.session-link__arrow {
  display: inline-block;
  margin-left: var(--space-inline-xs);
  color: var(--color-text-muted);
  transition: color 0.15s ease, transform 0.15s ease;
}

.session-link:hover .session-link__arrow {
  color: var(--color-action-primary);
  transform: translateX(var(--space-1));
}

@media (prefers-reduced-motion: reduce) {
  .session-link__arrow {
    transition: none;
  }

  .session-link:hover .session-link__arrow {
    transform: none;
  }
}

.session-link:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}
</style>
