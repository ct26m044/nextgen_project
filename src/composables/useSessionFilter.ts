import { ref, computed, toValue } from 'vue'
import type { ComputedRef, MaybeRefOrGetter, Ref } from 'vue'
import type { Session } from '../types/conference'

export interface SessionFilter {
  selectedLevel: Ref<string>
  selectedTrack: Ref<string>
  selectedDay: Ref<string>
  filteredSessions: ComputedRef<Session[]>
  reset: () => void
}

export function useSessionFilter(sessions: MaybeRefOrGetter<Session[]>): SessionFilter {
  const selectedLevel = ref<string>('')
  const selectedTrack = ref<string>('')
  const selectedDay = ref<string>('')

  const filteredSessions = computed(() => {
    return toValue(sessions).filter(session => {
      const matchesLevel = selectedLevel.value === '' ||
        session.level === selectedLevel.value

      const matchesTrack = selectedTrack.value === '' ||
        session.trackId === selectedTrack.value

      const matchesDay = selectedDay.value === '' ||
        session.day === selectedDay.value

      return matchesLevel && matchesTrack && matchesDay
    })
  })

  function reset(): void {
    selectedLevel.value = ''
    selectedTrack.value = ''
    selectedDay.value = ''
  }

  return {
    selectedLevel,
    selectedTrack,
    selectedDay,
    filteredSessions,
    reset
  }
}