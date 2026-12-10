<template>
  <q-header elevated class="app-header">
    <q-toolbar class="app-toolbar">
      <router-link to="/" class="brand-link">
        <span class="brand-name">Cliford Millan</span>
        <span class="brand-accent">·</span>
      </router-link>

      <q-space />

      <nav class="nav" aria-label="Main navigation">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="nav-link"
          :class="{ 'is-active': isActive(item.path) }"
        >
          {{ item.label }}
        </router-link>
      </nav>
    </q-toolbar>
  </q-header>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/projects', label: 'Projects' },
  { path: '/profile', label: 'Profile' },
]

const isActive = (path) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}
</script>

<style scoped>
.app-header {
  --honey-gold: #d4af37;
  background: #000;
  color: #fff;
  border-bottom: 1px solid #1f2937;
}

.app-toolbar {
  height: 72px;
  padding: 0 clamp(1.5rem, 4vw, 3rem);
}

.brand-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #fff;
  text-decoration: none;
  font-family: 'Syne', sans-serif;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.brand-name {
  font-size: 1.5rem;
}

.brand-accent {
  color: var(--honey-gold);
  font-weight: 700;
  font-size: 1.5rem;
}

.nav {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.nav-link {
  position: relative;
  padding: 0.5rem 0;
  color: #9ca3af;
  text-decoration: none;
  font-family: 'Space Grotesk', sans-serif;
  font-size: 0.875rem;
  font-weight: 500;
  transition: color 0.2s ease;
}

.nav-link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background: var(--honey-gold);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.3s ease;
}

.nav-link:hover {
  color: #fff;
}

.nav-link:hover::after,
.nav-link.is-active::after {
  transform: scaleX(1);
  transform-origin: left;
}

.nav-link.is-active {
  color: var(--honey-gold);
}

.nav-link:focus-visible {
  outline: 2px solid var(--honey-gold);
  outline-offset: 4px;
  border-radius: 4px;
}
</style>