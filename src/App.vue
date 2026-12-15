<script setup lang="ts">
import MyProgramCounter from './components/feature/my-program/MyProgramCounter.vue'
</script>

<template>
  <div>
    <header class="site-header">
      <div class="site-header__inner">
        <RouterLink to="/" class="site-header__brand" aria-label="PixelFlow – zur Startseite">
          PixelFlow
        </RouterLink>
        <nav class="site-nav" aria-label="Hauptnavigation">
          <RouterLink to="/">Startseite</RouterLink>
          <RouterLink to="/program">Programm</RouterLink>
          <MyProgramCounter />
        </nav>
      </div>
    </header>

    <RouterView />
  </div>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
}

.site-header__inner {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-inline-lg);
  max-width: 1000px;
  margin: 0 auto;
  padding: var(--space-stack-md) var(--space-page-gutter);
}

.site-header__brand {
  margin: 0;
  color: var(--color-text-primary);
  font-family: var(--text-h3-font-family);
  font-size: var(--text-h3-font-size);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
  letter-spacing: var(--letter-spacing-tight);
  text-decoration: none;
  border-radius: 6px;
}

.site-header__brand:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}

.site-nav {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-inline-xs);
}

/* Applies to the RouterLinks here and to the root <a> of MyProgramCounter */
.site-nav a {
  padding: var(--space-2) var(--space-3);
  border-radius: 6px;
  color: var(--color-text-secondary);
  font-family: var(--text-label-font-family);
  font-size: var(--text-label-font-size);
  font-weight: var(--text-label-font-weight);
  line-height: var(--text-label-line-height);
  text-decoration: none;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.site-nav a:hover {
  background: var(--color-surface-muted);
  color: var(--color-text-primary);
}

.site-nav a.router-link-active {
  background: var(--color-surface-muted);
  color: var(--color-action-primary);
  font-weight: var(--font-weight-semibold);
}

.site-nav a:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 2px;
}
</style>
