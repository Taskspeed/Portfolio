<template>
  <footer class="site-footer">
    <div class="pf-container footer-inner">
      <p class="copyright">© 2025 Cliford Millan</p>
      <div class="footer-icons">
        <a
          v-for="s in socials.filter((x) => x.label !== 'OnlineJobs.ph')"
          :key="s.label"
          :href="s.href"
          :target="s.external ? '_blank' : undefined"
          :rel="s.external ? 'noopener noreferrer' : undefined"
          :aria-label="s.label"
          class="footer-icon-link"
        >
          <svg v-if="s.svg" class="pf-icon" :viewBox="s.svg.viewBox" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" :d="s.svg.path" />
          </svg>
          <q-icon v-else :name="s.icon" size="20px" />
        </a>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { socials } from '@/data/socials'
</script>

<style scoped>
.site-footer {
  padding: 2.5rem 0;
  background: #000;
  border-top: 1px solid #1f2937;
}

.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}

.copyright {
  margin: 0;
  font-size: 0.875rem;
  color: #6b7280;
}

.footer-icons {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.footer-icon-link {
  display: inline-flex;
  color: #9ca3af;
  transition: color 0.2s ease;
}

.footer-icon-link:hover {
  color: var(--honey-gold);
}

@media (max-width: 640px) {
  .footer-inner {
    flex-direction: column;
  }
}
</style>