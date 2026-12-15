<script setup lang="ts">
import { computed } from 'vue'
import { useConferenceData } from '../../../composables/useConferenceData'
import type { Session } from '../../../types/conference'

const props = defineProps<{
  session: Session
}>()

const { getTrack, getRoom } = useConferenceData()

const headingId = computed(() => `session-title-${props.session.id}`)
</script>

<template>
  <article class="session-card" :aria-labelledby="headingId">
    <h2 :id="headingId">
      <RouterLink
        class="session-link"
        data-session-link
        :to="{ name: 'session-detail', params: { id: session.id } }"
      >
        {{ session.title }}
      </RouterLink>
    </h2>

    <p>
      <time :datetime="session.day">{{ session.day }}</time> |
      <time :datetime="`${session.day}T${session.startTime}`">{{ session.startTime }}</time>
      <span aria-hidden="true">–</span>
      <span class="visually-hidden">bis</span>
      <time :datetime="`${session.day}T${session.endTime}`">{{ session.endTime }}</time>
    </p>

    <p>Track: {{ getTrack(session.trackId)?.name }}</p>
    <p>Raum: {{ getRoom(session.roomId)?.name }}</p>
    <p>Level: {{ session.level }}</p>
  </article>
</template>

<style scoped>
.session-card {
  padding: var(--space-card-padding);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  text-align: left;
}

.session-card:focus-within {
  border-color: var(--color-focus-ring);
}

.session-card h2 {
  margin: 0 0 var(--space-stack-xs);
  color: var(--color-text-primary);
  font-family: var(--text-h3-font-family);
  font-size: var(--text-h3-font-size);
  font-weight: var(--text-h3-font-weight);
  line-height: var(--line-height-tight);
}

.session-link {
  color: inherit;
  text-decoration: none;
  transition: color 0.15s ease;
}

.session-link:hover {
  color: var(--color-action-primary);
}

.session-link:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
  border-radius: 2px;
}

.session-card p {
  margin-top: 8px;
}
</style>