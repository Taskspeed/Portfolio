<template>
  <q-page class="pf-page">
    <!-- Hero -->
    <section class="pf-section profile-hero">
      <div class="pf-container">
        <div class="hero-grid">
          <div class="hero-content">
            <p class="hero-badge">Backend Developer</p>
            <h1 class="pf-h1">Cliford <span class="accent">Millan</span></h1>
            <p class="hero-title">
              Laravel Backend Developer specializing in RESTful API development and management
              system development.
            </p>
            <p class="hero-intro">
              Experienced in building reliable backend solutions, designing and managing databases,
              implementing data validation, and developing business logic to support efficient
              system operations. Skilled in Laravel, PHP, MySQL, and SQL Server, with a strong focus
              on API integration, data security, and backend performance.
            </p>

            <div class="hero-links">
              <a
                v-for="s in socials"
                :key="s.label"
                :href="s.href"
                :target="s.external ? '_blank' : undefined"
                :rel="s.external ? 'noopener noreferrer' : undefined"
                class="pf-link-btn"
              >
                <svg v-if="s.svg" class="pf-icon" :viewBox="s.svg.viewBox" fill="currentColor" aria-hidden="true">
                  <path fill-rule="evenodd" :d="s.svg.path" />
                </svg>
                <q-icon v-else :name="s.icon" size="20px" />
                <span>{{ s.label }}</span>
              </a>
            </div>
          </div>

          <div class="hero-side">
            <img src="/images/profile/profile.jpg" alt="Cliford Millan" class="profile-image" />
          </div>
        </div>
      </div>
    </section>

    <!-- Summary -->
    <section class="pf-section">
      <div class="pf-container">
        <div class="narrow">
          <h2 class="pf-h2">Professional Summary</h2>
          <p class="summary-text">
            A Laravel Backend Developer specializing in RESTful API development and management
            system development. Experienced in building reliable backend solutions, designing and
            managing databases, implementing data validation, and developing business logic to
            support efficient system operations.
          </p>
          <p class="summary-text">
            Skilled in Laravel, PHP, MySQL, and SQL Server, with a strong focus on API integration,
            data security, and backend performance. Passionate about building scalable,
            maintainable, and efficient applications that solve real-world business needs.
          </p>
          <p class="summary-text">
            Currently working as a Backend Developer at Tagum City Hall (July 2025 – Present),
            handling RESTful API development, database management, data validation, and backend
            business logic for various management systems.
          </p>
        </div>
      </div>
    </section>

    <!-- Experience -->
    <section class="pf-section">
      <div class="pf-container">
        <header class="pf-header">
          <h2 class="pf-h2">Work Experience</h2>
          <p class="pf-lead">Building backend systems for government and enterprise applications</p>
        </header>

        <article class="pf-card experience-card">
          <div class="experience-header">
            <div>
              <h3>Backend Developer</h3>
              <p class="company">Tagum City Hall</p>
            </div>
            <div class="experience-when">
              <span class="when-date">July 2025 – Present</span>
              <span class="when-place">Tagum City, Philippines</span>
            </div>
          </div>

          <p class="experience-summary">
            Working as a Backend Developer responsible for developing, maintaining, and improving
            management systems and application backend services. Experienced in building RESTful
            APIs, managing databases, implementing data validation, and developing backend business
            logic to support various organizational processes.
          </p>

          <h4 class="mini-heading">Key Responsibilities</h4>
          <ul class="check-list">
            <li v-for="r in responsibilities" :key="r">
              <q-icon name="check_circle" size="20px" class="check" />
              <span>{{ r }}</span>
            </li>
          </ul>

          <h4 class="mini-heading">Projects Handled</h4>
          <div class="handled-list">
            <div v-for="(p, i) in projectsHandled" :key="p.title" class="handled-card">
              <h5>{{ i + 1 }}. {{ p.title }}</h5>
              <p class="handled-role">{{ p.role }}</p>
              <ul>
                <li v-for="pt in p.points" :key="pt">{{ pt }}</li>
              </ul>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- Education -->
    <section class="pf-section">
      <div class="pf-container">
        <header class="pf-header">
          <h2 class="pf-h2">Education</h2>
          <p class="pf-lead">Academic background and continuous learning</p>
        </header>

        <div class="education-grid">
          <article class="pf-card">
            <div class="pf-icon-box icon-lg"><q-icon name="school" size="32px" /></div>
            <h3 class="edu-title">Bachelor of Science in Information Technology (BSIT)</h3>
            <p class="edu-school">Davao del Norte State College</p>
            <p class="edu-years">2021 – 2025</p>
            <p class="edu-desc">
              Completed a Bachelor of Science in Information Technology, gaining knowledge and
              practical experience in software development, database management, web and mobile
              application development, and information systems.
            </p>
          </article>

          <article class="pf-card">
            <div class="pf-icon-box icon-lg"><q-icon name="code" size="32px" /></div>
            <h3 class="edu-title">Technical Skills &amp; Certifications</h3>
            <p class="edu-school">Continuous Learning &amp; Professional Development</p>
            <div class="skills-grid">
              <span v-for="s in skills" :key="s" class="skill-tag">{{ s }}</span>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Technical skills -->
    <section class="pf-section">
      <div class="pf-container">
        <header class="pf-header">
          <h2 class="pf-h2">Technical Skills</h2>
          <p class="pf-lead">Technologies and tools used across all projects</p>
        </header>

        <div class="tech-grid">
          <div v-for="c in techCategories" :key="c.name" class="pf-card tech-card">
            <div class="pf-icon-box"><q-icon :name="c.icon" size="28px" /></div>
            <h3>{{ c.name }}</h3>
            <ul>
              <li v-for="i in c.items" :key="i">{{ i }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Connect -->
    <section class="pf-section pf-section--last">
      <div class="pf-container">
        <header class="pf-header pf-header--center">
          <h2 class="pf-h2">Let's Connect</h2>
          <p class="pf-lead">
            I'm always open to discussing new opportunities, interesting projects, or just having a
            conversation about technology.
          </p>
        </header>

        <div class="contact-grid">
          <a
            v-for="s in socials"
            :key="s.label"
            :href="s.href"
            :target="s.external ? '_blank' : undefined"
            :rel="s.external ? 'noopener noreferrer' : undefined"
            class="pf-card contact-card"
          >
            <div class="pf-icon-box icon-lg contact-icon">
              <svg v-if="s.svg" class="icon-32" :viewBox="s.svg.viewBox" fill="currentColor" aria-hidden="true">
                <path fill-rule="evenodd" :d="s.svg.path" />
              </svg>
              <q-icon v-else :name="s.icon" size="32px" />
            </div>
            <h3>{{ s.label }}</h3>
            <p>{{ s.handle }}</p>
          </a>
        </div>
      </div>
    </section>

    <SiteFooter />
  </q-page>
</template>

<script setup>
import SiteFooter from '@/components/SiteFooter.vue'
import { socials } from '@/data/socials'
import { techCategories } from '@/data/techCategories'

const responsibilities = [
  'Develop and maintain RESTful APIs for web and mobile applications.',
  'Design, manage, and optimize database structures, relationships, and queries.',
  'Implement server-side validation to ensure data accuracy and integrity.',
  'Develop backend business logic for different management system modules.',
  'Implement authentication, authorization, and access control.',
  'Integrate backend services with frontend and mobile applications.',
  'Handle API debugging, troubleshooting, and performance improvements.',
  'Maintain existing applications and develop new backend functionalities.',
  'Implement background processing for system operations.',
]

const projectsHandled = [
  {
    title: 'Recruitment, Selection and Placement (RSP) System',
    role: 'Backend Developer',
    points: [
      'Developed APIs for online recruitment, applicant management, interview scheduling, and assessments.',
      'Managed database operations, validation, authentication, and recruitment workflows.',
    ],
  },
  {
    title: 'Learning and Development (L&D) Management System',
    role: 'Full-Stack Developer',
    points: [
      'Developed employee training management, competency-based development, assessments, evaluations, and certificate functionalities.',
      'Handled backend APIs, database management, and frontend integration.',
    ],
  },
  {
    title: 'CHAMP – Patient and Clinic Management System',
    role: 'Backend Developer',
    points: [
      'Developed backend functionalities for patient records, consultations, billing, laboratory requests, and medical history tracking.',
    ],
  },
  {
    title: 'NutriRice – Rice Nutrient Deficiency Detection System',
    role: 'Full-Stack Developer',
    points: [
      'Developed Laravel backend services and React Native mobile application features.',
      'Integrated machine learning detection results and developed administration features for monitoring nutrient deficiencies.',
    ],
  },
]

const skills = [
  'Laravel',
  'PHP',
  'SQL Server',
  'MySQL',
  'RESTful API',
  'Vue.js',
  'Quasar',
  'Pinia',
  'React Native',
  'Laravel Sanctum',
  'Spatie Permission',
  'Laravel Queue',
  'Postman',
  'Git/GitHub',
  'PDFMake',
  'SweetAlert',
]
</script>

<style scoped>
.accent {
  color: var(--honey-gold);
}

.narrow {
  max-width: 48rem;
}

/* ============ HERO ============ */
.profile-hero {
  padding: 5rem 0 6rem;
  background: linear-gradient(135deg, rgba(17, 24, 39, 0.5), transparent 60%);
}

.hero-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5rem;
  align-items: center;
}

.hero-badge {
  display: inline-block;
  margin: 0 0 1.5rem;
  padding: 0.375rem 1rem;
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  border-radius: 9999px;
  background: #1a1a1a;
  color: var(--honey-gold);
}

.hero-title {
  margin: 0 0 2rem;
  font-size: 1.5rem;
  font-weight: 500;
  line-height: 1.4;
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

.profile-image {
  display: block;
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border-radius: 2rem;
  border: 1px solid #1f2937;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
}

/* ============ SUMMARY ============ */
.summary-text {
  margin: 0 0 1.5rem;
  font-size: 1.125rem;
  line-height: 1.8;
  color: #d1d5db;
}

.summary-text:last-child {
  margin-bottom: 0;
}

/* ============ EXPERIENCE ============ */
.experience-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.experience-header h3 {
  margin: 0 0 0.5rem;
  font-family: 'Syne', sans-serif;
  font-size: 1.5rem;
  font-weight: 600;
  color: #fff;
}

.company {
  margin: 0;
  font-size: 1.125rem;
  color: #9ca3af;
}

.experience-when {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.25rem;
}

.when-date {
  font-weight: 500;
  color: #fff;
}

.when-place {
  font-size: 0.875rem;
  color: #9ca3af;
}

.experience-summary {
  margin: 0 0 2rem;
  line-height: 1.7;
  color: #d1d5db;
}

.mini-heading {
  margin: 0 0 1rem;
  font-family: 'Syne', sans-serif;
  font-size: 1rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #fff;
}

.check-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin: 0 0 2.5rem;
  padding: 0;
  list-style: none;
}

.check-list li {
  display: flex;
  gap: 0.75rem;
  line-height: 1.7;
  color: #d1d5db;
}

.check {
  flex-shrink: 0;
  margin-top: 2px;
  color: var(--honey-gold);
}

.handled-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.handled-card {
  padding: 1.5rem;
  background: #0a0a0a;
  border: 1px solid #333;
  border-radius: 1rem;
  transition: border-color 0.2s ease;
}

.handled-card:hover {
  border-color: #444;
}

.handled-card h5 {
  margin: 0 0 0.5rem;
  font-family: 'Syne', sans-serif;
  font-size: 1.125rem;
  font-weight: 600;
  color: #fff;
}

.handled-role {
  margin: 0 0 0.75rem;
  font-size: 0.875rem;
  color: #9ca3af;
}

.handled-card ul {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin: 0;
  padding-left: 1.25rem;
  font-size: 0.875rem;
  line-height: 1.7;
  color: #d1d5db;
}

.handled-card li::marker {
  color: var(--honey-gold);
}

/* ============ EDUCATION ============ */
.education-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
}

.icon-lg {
  width: 4rem;
  height: 4rem;
  margin-bottom: 1.5rem;
  border-radius: 1.25rem;
}

.edu-title {
  margin: 0 0 0.5rem;
  font-family: 'Syne', sans-serif;
  font-size: 1.25rem;
  font-weight: 600;
  color: #fff;
}

.edu-school {
  margin: 0 0 0.5rem;
  font-size: 1.125rem;
  color: #9ca3af;
}

.edu-years {
  margin: 0 0 1.5rem;
  color: #6b7280;
}

.edu-desc {
  margin: 0;
  line-height: 1.7;
  color: #d1d5db;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem;
  margin-top: 1.5rem;
}

.skill-tag {
  padding: 0.5rem 0.75rem;
  font-size: 0.8125rem;
  text-align: center;
  border-radius: 0.75rem;
  background: #1a1a1a;
  border: 1px solid #333;
  color: #9ca3af;
  transition: all 0.2s ease;
}

.skill-tag:hover {
  border-color: var(--honey-gold);
  color: var(--honey-gold);
}

/* ============ TECH SKILLS ============ */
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

/* ============ CONTACT ============ */
.contact-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  max-width: 64rem;
  margin: 0 auto;
}

.contact-card {
  display: block;
  padding: 2rem 1.5rem;
  color: inherit;
  text-align: center;
  text-decoration: none;
}

.contact-card:hover {
  border-color: var(--honey-gold);
  background: #1a1a1a;
  transform: translateY(-4px);
}

.contact-icon {
  margin: 0 auto 1rem;
}

.icon-32 {
  width: 32px;
  height: 32px;
}

.contact-card h3 {
  margin: 0 0 0.25rem;
  font-family: 'Syne', sans-serif;
  font-size: 1.125rem;
  font-weight: 600;
  color: #fff;
}

.contact-card p {
  margin: 0;
  font-size: 0.875rem;
  color: #9ca3af;
  word-break: break-word;
}

/* ============ RESPONSIVE ============ */
@media (max-width: 1280px) {
  .tech-grid,
  .contact-grid {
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
}

@media (max-width: 768px) {
  .experience-header {
    flex-direction: column;
  }

  .experience-when {
    align-items: flex-start;
  }

  .education-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .tech-grid,
  .contact-grid {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .handled-card,
  .skill-tag,
  .tech-card,
  .contact-card {
    transition: none;
  }
}
</style>