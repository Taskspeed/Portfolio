<template>
  <q-page class="home-page">
    <!-- Hero -->
    <section class="hero-section">
      <div class="container">
        <div class="hero-grid">
          <!-- Left -->
          <div class="hero-content">
            <h1 class="hero-name">
              Cliford <span class="accent">Millan</span>
            </h1>
            <p class="hero-title">Laravel Backend Developer</p>
            <p class="hero-intro">
              A Laravel Backend Developer specializing in RESTful API development and management
              system development. Experienced in building reliable backend solutions, designing and
              managing databases, implementing data validation, and developing business logic to
              support efficient system operations. Skilled in Laravel, PHP, MySQL, and SQL Server,
              with a strong focus on API integration, data security, and backend performance.
            </p>

            <div class="hero-links">
              <a
                v-for="s in socials"
                :key="s.label"
                :href="s.href"
                :target="s.external ? '_blank' : undefined"
                :rel="s.external ? 'noopener noreferrer' : undefined"
                class="hero-link"
              >
                <svg
                  v-if="s.svg"
                  class="link-icon"
                  :viewBox="s.svg.viewBox"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path fill-rule="evenodd" :d="s.svg.path" />
                </svg>
                <q-icon v-else :name="s.icon" size="20px" />
                <span>{{ s.label }}</span>
              </a>
            </div>
          </div>

          <!-- Right -->
          <div class="hero-side">
            <img
              src="/images/profile/profile.jpg"
              alt="Cliford Millan"
              class="profile-image"
            />

            <!-- <div class="education-card">
              <h3 class="card-title">
                <q-icon name="school" size="24px" />
                <span>Education</span>
              </h3>
              <h4 class="edu-degree">Bachelor of Science in Information Technology (BSIT)</h4>
              <p class="edu-school">Davao del Norte State College</p>
              <p class="edu-years">2021 – 2025</p>
              <p class="edu-desc">
                Completed a Bachelor of Science in Information Technology, gaining knowledge and
                practical experience in software development, database management, web and mobile
                application development, and information systems.
              </p>
            </div> -->
          </div>
        </div>
      </div>
    </section>

    <!-- Projects -->
    <section class="projects-section">
      <div class="container">
        <header class="section-header">
          <h2 class="section-heading">Featured Projects</h2>
          <p class="section-sub">
            A collection of backend and full-stack projects built with Laravel, Vue.js, and React
            Native
          </p>
        </header>

        <div class="projects-grid">
          <router-link
            v-for="p in projects"
            :key="p.to"
            :to="p.to"
            class="project-card"
          >
            <div class="project-head">
              <span class="project-tag">{{ p.role }}</span>
              <h3>{{ p.title }}</h3>
              <p class="project-meta">{{ p.meta }}</p>
            </div>

            <p class="project-desc">{{ p.desc }}</p>

            <div class="tech-tags">
              <span v-for="t in p.tech" :key="t" class="tech-tag">{{ t }}</span>
            </div>

            <div class="card-footer">
              <span>View Details</span>
              <q-icon name="arrow_forward" size="18px" class="card-arrow" />
            </div>
          </router-link>
        </div>

        <div class="cta-wrap">
          <router-link to="/projects" class="cta-button">
            View All Projects
            <q-icon name="arrow_forward" size="20px" />
          </router-link>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer-section">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-about">
            <h3 class="footer-name">Cliford Millan</h3>
            <p>
              Laravel Backend Developer specializing in RESTful API development and management
              system development.
            </p>
          </div>

          <div>
            <h4 class="footer-heading">Quick Links</h4>
            <nav class="footer-nav">
              <router-link to="/" class="footer-link">Home</router-link>
              <router-link to="/projects" class="footer-link">Projects</router-link>
              <router-link to="/profile" class="footer-link">Profile</router-link>
            </nav>
          </div>

          <div>
            <h4 class="footer-heading">Contact</h4>
            <a href="mailto:clifordmandabonmillan@gmail.com" class="footer-link footer-mail">
              <q-icon name="mail_outline" size="18px" />
              clifordmandabonmillan@gmail.com
            </a>
          </div>

          <div>
            <h4 class="footer-heading">Connect</h4>
            <div class="footer-social">
              <a
                v-for="s in socials"
                :key="s.label"
                :href="s.href"
                :target="s.external ? '_blank' : undefined"
                :rel="s.external ? 'noopener noreferrer' : undefined"
                class="social-link"
              >
                <svg
                  v-if="s.svg"
                  class="link-icon"
                  :viewBox="s.svg.viewBox"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path fill-rule="evenodd" :d="s.svg.path" />
                </svg>
                <q-icon v-else :name="s.icon" size="18px" />
                {{ s.label }}
              </a>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <p>© 2025 Cliford Millan. Built with Laravel, Vue.js &amp; Quasar.</p>
        </div>
      </div>
    </footer>
  </q-page>
</template>

<script setup>
const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/Taskspeed',
    external: true,
    svg: {
      viewBox: '0 0 16 16',
      path: 'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z',
    },
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/ClifordMillan2002',
    external: true,
    svg: {
      viewBox: '0 0 24 24',
      path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
    },
  },
  {
    label: 'OnlineJobs.ph',
    href: 'https://v2.onlinejobs.ph/jobseekers/info/4480603',
    external: true,
    icon: 'work_outline',
  },
  {
    label: 'Email',
    href: 'mailto:clifordmandabonmillan@gmail.com',
    external: false,
    icon: 'mail_outline',
  },
]

const projects = [
  {
    to: '/projects/rsp',
    role: 'Backend Developer',
    title: 'Recruitment, Selection and Placement (RSP) System',
    meta: 'July 2024 • Tagum City Hall',
    desc: 'Web-based recruitment management platform for online job applications, applicant management, interview scheduling, and assessments.',
    tech: ['Laravel', 'PHP', 'SQL Server', 'RESTful API', 'Quasar', 'Pinia'],
  },
  {
    to: '/projects/lnd',
    role: 'Full-Stack Developer',
    title: 'Learning and Development (L&D) Management System',
    meta: '2026 • Tagum City Hall',
    desc: 'Employee training and development management system with competency-based development, assessments, evaluations, and certificate management.',
    tech: ['Laravel', 'PHP', 'SQL Server', 'RESTful API', 'Quasar', 'Pinia'],
  },
  {
    to: '/projects/champ',
    role: 'Backend Developer',
    title: 'CHAMP — Patient and Clinic Management System',
    meta: 'Sep 2024 – Jan 2025 • Tagum City Hall',
    desc: 'Patient and clinic management system for patient records, consultations, billing, laboratory requests, and medical history tracking.',
    tech: ['Laravel', 'PHP', 'SQL Server', 'RESTful API'],
  },
  {
    to: '/projects/nutririce',
    role: 'Full-Stack Developer',
    title: 'NutriRice — Rice Nutrient Deficiency Detection',
    meta: 'May 2022 – June 2023 • Thesis Project',
    desc: 'Rice nutrient deficiency detection system with React Native mobile app and Laravel backend, integrating ML detection results.',
    tech: ['Laravel', 'React Native', 'SQL Server', 'RESTful API', 'ML Model'],
  },
]
</script>

<style scoped>
.home-page {
  --honey-gold: #d4af37;
  background: #000;
  color: #fff;
  font-family: 'Space Grotesk', sans-serif;
}

.accent {
  color: var(--honey-gold);
}

.container {
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 clamp(1.5rem, 4vw, 3rem);
  box-sizing: border-box;
}

/* ============ HERO ============ */
.hero-section {
  padding: 5rem 0 6rem;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5rem;
  align-items: start;
}

.hero-name {
  margin: 0 0 1.5rem;
  font-family: 'Syne', sans-serif;
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.1;
  color: #fff;
}

.hero-title {
  margin: 0 0 2rem;
  font-size: 1.25rem;
  font-weight: 500;
  color: #d1d5db;
}

.hero-intro {
  max-width: 36rem;
  margin: 0 0 2.5rem;
  font-size: 1.125rem;
  line-height: 1.8;
  color: #d1d5db;
}

.hero-links {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.hero-link,
.social-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  border: 1px solid #374151;
  border-radius: 0.75rem;
  color: #d1d5db;
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1;
  transition: all 0.2s ease;
}

.hero-link {
  padding: 0.75rem 1.25rem;
}

.social-link {
  padding: 0.5rem 1rem;
  color: #9ca3af;
}

.hero-link:hover,
.social-link:hover {
  border-color: var(--honey-gold);
  background: #111;
  color: var(--honey-gold);
}

.link-icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.hero-side {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

.profile-image {
  display: block;
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border-radius: 1.5rem;
  border: 1px solid #1f2937;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
}

.education-card {
  padding: 2rem;
  background: rgba(17, 17, 17, 0.8);
  border: 1px solid #333;
  border-radius: 1.5rem;
  backdrop-filter: blur(16px);
}

.card-title {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 0 0 1.5rem;
  font-family: 'Syne', sans-serif;
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--honey-gold);
}

.edu-degree {
  margin: 0 0 0.25rem;
  font-size: 1.125rem;
  font-weight: 600;
  color: #fff;
}

.edu-school {
  margin: 0 0 0.5rem;
  color: #d1d5db;
}

.edu-years {
  margin: 0 0 1rem;
  font-size: 0.875rem;
  color: #6b7280;
}

.edu-desc {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.7;
  color: #9ca3af;
}

/* ============ PROJECTS ============ */
.projects-section {
  padding: 5rem 0 6rem;
  border-top: 1px solid #111827;
}

.section-header {
  margin-bottom: 4rem;
  text-align: center;
}

.section-heading {
  margin: 0 0 1rem;
  font-family: 'Syne', sans-serif;
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  color: #fff;
}

.section-sub {
  max-width: 42rem;
  margin: 0 auto;
  font-size: 1.125rem;
  color: #9ca3af;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

.project-card {
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  background: #111;
  border: 1px solid #333;
  border-radius: 1.5rem;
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
  margin-bottom: 1rem;
}

.project-tag {
  display: inline-block;
  margin-bottom: 0.75rem;
  padding: 0.25rem 0.75rem;
  font-size: 0.75rem;
  font-weight: 500;
  border-radius: 9999px;
  background: #1f1f1f;
  color: #9ca3af;
  transition: all 0.2s ease;
}

.project-card:hover .project-tag {
  background: var(--honey-gold);
  color: #000;
}

.project-card h3 {
  margin: 0 0 0.5rem;
  font-family: 'Syne', sans-serif;
  font-size: 1.125rem;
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
  margin: 0 0 1rem;
  font-size: 0.875rem;
  line-height: 1.7;
  color: #9ca3af;
}

.tech-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.tech-tag {
  padding: 0.25rem 0.625rem;
  font-size: 0.6875rem;
  font-weight: 600;
  border-radius: 0.375rem;
  background: rgba(212, 175, 55, 0.12);
  border: 1px solid rgba(212, 175, 55, 0.35);
  color: var(--honey-gold);
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1px solid #1f2937;
  font-size: 0.875rem;
  color: #6b7280;
}

.card-arrow {
  transition: color 0.2s ease;
}

.project-card:hover .card-arrow {
  color: var(--honey-gold);
}

.cta-wrap {
  margin-top: 3rem;
  text-align: center;
}

.cta-button {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  border: 1px solid var(--honey-gold);
  border-radius: 0.75rem;
  color: #fff;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.2s ease;
}

.cta-button:hover {
  background: var(--honey-gold);
  color: #000;
}

/* ============ FOOTER ============ */
.footer-section {
  padding: 4rem 0;
  border-top: 1px solid #111827;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1.3fr 1.5fr;
  gap: 3rem;
}

.footer-name {
  margin: 0 0 1rem;
  font-family: 'Syne', sans-serif;
  font-size: 1.125rem;
  font-weight: 600;
  color: #fff;
}

.footer-about p {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.7;
  color: #9ca3af;
}

.footer-heading {
  margin: 0 0 1rem;
  font-size: 0.875rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #fff;
}

.footer-nav {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.footer-link {
  color: #9ca3af;
  text-decoration: none;
  font-size: 0.875rem;
  transition: color 0.2s ease;
}

.footer-link:hover {
  color: #fff;
}

.footer-mail {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  word-break: break-all;
}

.footer-social {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.footer-social .link-icon {
  width: 18px;
  height: 18px;
}

.footer-bottom {
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid #111827;
  text-align: center;
}

.footer-bottom p {
  margin: 0;
  font-size: 0.875rem;
  color: #6b7280;
}

/* ============ RESPONSIVE ============ */
@media (max-width: 1280px) {
  .projects-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 1024px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 3rem;
  }

  .hero-content {
    text-align: center;
  }

  .hero-intro {
    margin-left: auto;
    margin-right: auto;
  }

  .hero-links {
    justify-content: center;
  }

  .hero-side {
    width: 100%;
    max-width: 400px;
    margin: 0 auto;
  }

  .footer-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 640px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }

  .footer-grid {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .footer-social {
    justify-content: center;
  }

  .footer-mail {
    justify-content: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .project-card,
  .hero-link,
  .social-link,
  .cta-button {
    transition: none;
  }
}
</style>