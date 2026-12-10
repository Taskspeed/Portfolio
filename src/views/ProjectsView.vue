<template>
  <q-page class="pf-page">
    <!-- Header -->
    <header class="pf-section projects-header">
      <div class="pf-container">
        <h1 class="pf-h1">Projects</h1>
        <p class="pf-lead">
          A collection of backend and full-stack projects built with Laravel, Vue.js, React Native,
          and modern web technologies.
        </p>
      </div>
    </header>

    <!-- Projects -->
    <section class="pf-section">
      <div class="pf-container">
        <div class="projects-grid">
          <router-link v-for="p in projects" :key="p.to" :to="p.to" class="pf-card project-card">
            <div class="project-head">
              <span class="project-tag">{{ p.role }}</span>
              <h2>{{ p.title }}</h2>
              <p class="project-meta">{{ p.meta }}</p>
            </div>

            <p class="project-desc">{{ p.desc }}</p>

            <div class="tech-stack">
              <h3>Technology Stack</h3>
              <div class="tech-tags">
                <span v-for="t in p.tech" :key="t" class="pf-chip">{{ t }}</span>
              </div>
            </div>

            <div class="card-footer">
              <span class="footer-text">View Project Details</span>
              <q-icon name="arrow_forward" size="20px" class="footer-icon" />
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Core Technologies -->
    <section class="pf-section pf-section--last">
      <div class="pf-container">
        <header class="pf-header pf-header--center">
          <h2 class="pf-h2">Core Technologies</h2>
          <p class="pf-lead">Technologies and tools used across all projects</p>
        </header>

        <div class="tech-grid">
          <div v-for="c in techCategories" :key="c.name" class="pf-card tech-card">
            <div class="pf-icon-box">
              <q-icon :name="c.icon" size="28px" />
            </div>
            <h3>{{ c.name }}</h3>
            <ul>
              <li v-for="i in c.items" :key="i">{{ i }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <SiteFooter />
  </q-page>
</template>

<script setup>
import SiteFooter from '@/components/SiteFooter.vue'
import { techCategories } from '@/data/techCategories'

const projects = [
  {
    to: '/projects/rsp',
    role: 'Backend Developer',
    title: 'Recruitment, Selection and Placement (RSP) System',
    meta: 'July 2024 – Present • Tagum City Hall',
    desc: 'Web-based recruitment management platform for online job applications, applicant management, interview scheduling, and assessments. Built with Laravel backend and Quasar frontend.',
    tech: [
      'Laravel',
      'PHP',
      'SQL Server',
      'RESTful API',
      'Quasar',
      'Pinia',
      'Laravel Queue',
      'SweetAlert',
      'PDFMake',
    ],
  },
  {
    to: '/projects/lnd',
    role: 'Full-Stack Developer',
    title: 'Learning and Development (L&D) Management System',
    meta: '2026 – Present • Tagum City Hall',
    desc: 'Employee training and development management system with competency-based development, assessments, evaluations, and certificate management. Full-stack with Laravel and Quasar.',
    tech: [
      'Laravel',
      'PHP',
      'SQL Server',
      'RESTful API',
      'Quasar',
      'Pinia',
      'Laravel Queue',
      'SweetAlert',
      'PDFMake',
    ],
  },
  {
    to: '/projects/champ',
    role: 'Backend Developer',
    title: 'CHAMP — Patient and Clinic Management System',
    meta: 'Sep 2024 – Jan 2025 • Tagum City Hall',
    desc: 'Patient and clinic management system for patient records, consultations, billing, laboratory requests, and medical history tracking. Centralized platform for clinic operations.',
    tech: ['Laravel', 'PHP', 'SQL Server', 'RESTful API'],
  },
  {
    to: '/projects/nutririce',
    role: 'Full-Stack Developer',
    title: 'NutriRice — Rice Nutrient Deficiency Detection System',
    meta: 'May 2022 – June 2023 • Thesis Project',
    desc: 'Rice nutrient deficiency detection system with React Native mobile app and Laravel backend, integrating ML detection results and admin monitoring features.',
    tech: ['Laravel', 'React Native', 'SQL Server', 'RESTful API', 'ML Model'],
  },
]
</script>

<style scoped>
.projects-header {
  padding: 5rem 0 4rem;
}

/* Projects grid */
.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
}

.project-card {
  display: flex;
  flex-direction: column;
  color: inherit;
  text-decoration: none;
  transition: all 0.3s ease;
}

.project-card:hover {
  border-color: var(--honey-gold);
  background: #1a1a1a;
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
}

.project-head {
  margin-bottom: 1.5rem;
}

.project-tag {
  display: inline-block;
  margin-bottom: 0.75rem;
  padding: 0.25rem 0.75rem;
  font-size: 0.75rem;
  font-weight: 500;
  border-radius: 9999px;
  background: #1a1a1a;
  border: 1px solid #333;
  color: #9ca3af;
  transition: all 0.2s ease;
}

.project-card:hover .project-tag {
  border-color: var(--honey-gold);
  color: var(--honey-gold);
}

.project-card h2 {
  margin: 0 0 0.75rem;
  font-family: 'Syne', sans-serif;
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.3;
  color: #fff;
}

.project-meta {
  margin: 0;
  font-size: 0.875rem;
  color: #9ca3af;
}

.project-desc {
  margin: 0 0 1.5rem;
  font-size: 0.9375rem;
  line-height: 1.7;
  color: #9ca3af;
}

.tech-stack {
  margin-bottom: 1.5rem;
}

.tech-stack h3 {
  margin: 0 0 0.75rem;
  font-size: 0.875rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #fff;
}

.tech-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
  padding-top: 1.5rem;
  border-top: 1px solid #1f2937;
  font-size: 0.875rem;
  color: #6b7280;
}

.footer-icon {
  transition: color 0.2s ease;
}

.project-card:hover .card-footer,
.project-card:hover .footer-icon {
  color: var(--honey-gold);
}

/* Core technologies */
.tech-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

.tech-card {
  padding: 1.5rem;
}

.tech-card:hover {
  transform: translateY(-4px);
}

.tech-card .pf-icon-box {
  margin-bottom: 1rem;
}

.tech-card h3 {
  margin: 0 0 1rem;
  font-family: 'Syne', sans-serif;
  font-size: 1.125rem;
  font-weight: 600;
  color: #fff;
}

.tech-card ul {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 0.875rem;
  color: #9ca3af;
}

/* Responsive */
@media (max-width: 1280px) {
  .tech-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 1024px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .tech-grid {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .project-card,
  .tech-card {
    transition: none;
  }
}
</style>