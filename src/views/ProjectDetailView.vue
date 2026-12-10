<template>
  <q-page class="pf-page">
    <template v-if="project">
      <!-- Header -->
      <header class="detail-header" :style="{ background: project.gradient }">
        <div class="pf-container">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <router-link to="/projects">Projects</router-link>
            <span class="sep">/</span>
            <span class="current" aria-current="page">{{ project.title }}</span>
          </nav>

          <div class="meta-row">
            <span class="role-tag">{{ project.role }}</span>
            <span class="period">{{ project.period }}</span>
          </div>

          <h1 class="pf-h1">{{ project.title }}</h1>
          <p class="detail-desc">{{ project.description }}</p>

          <div class="header-links">
            <a
              v-if="project.liveUrl"
              :href="project.liveUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="pf-link-btn"
            >
              <q-icon name="open_in_new" size="20px" />
              Live Demo
            </a>
            <a
              v-if="project.repoUrl"
              :href="project.repoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="pf-link-btn"
            >
              <q-icon name="code" size="20px" />
              Source Code
            </a>
          </div>
        </div>
      </header>

      <!-- Content -->
      <section class="detail-content">
        <div class="pf-container">
          <div class="content-grid">
            <!-- Main -->
            <div class="main-content">
              <section class="block">
                <h2 class="block-title">Project Overview</h2>
                <p v-for="paragraph in project.overview" :key="paragraph" class="body-text">
                  {{ paragraph }}
                </p>
              </section>

              <section class="block">
                <h2 class="block-title">The Challenge</h2>
                <p class="body-text">{{ project.challenge }}</p>
                <ul class="bullet-list">
                  <li v-for="item in project.challengeDetails" :key="item">{{ item }}</li>
                </ul>
              </section>

              <section class="block">
                <h2 class="block-title">The Solution</h2>
                <ul class="bullet-list">
                  <li v-for="item in project.solution" :key="item">{{ item }}</li>
                </ul>

                <template v-if="project.features.length">
                  <h3 class="sub-title">Key Features</h3>
                  <div class="features-grid">
                    <article v-for="f in project.features" :key="f.title" class="pf-card feature-card">
                      <div class="gradient-icon" :style="{ background: f.gradient }">
                        <q-icon :name="f.icon" size="24px" />
                      </div>
                      <h4>{{ f.title }}</h4>
                      <p>{{ f.description }}</p>
                    </article>
                  </div>
                </template>
              </section>

              <section class="block">
                <h2 class="block-title">Technology Stack</h2>
                <div class="tech-categories">
                  <div v-for="cat in project.techStack" :key="cat.name" class="tech-category">
                    <h3 class="tech-category-title">
                      <span class="gradient-icon gradient-icon--sm" :style="{ background: cat.gradient }">
                        <q-icon :name="cat.icon" size="20px" />
                      </span>
                      {{ cat.name }}
                    </h3>
                    <div class="tech-tags">
                      <span v-for="tech in cat.items" :key="tech" class="tech-tag">{{ tech }}</span>
                    </div>
                  </div>
                </div>
              </section>

              <section class="block">
                <h2 class="block-title">Results &amp; Impact</h2>
                <div class="results-grid">
                  <div v-for="m in project.metrics" :key="m.label" class="pf-card metric-card">
                    <div class="gradient-icon gradient-icon--lg" :style="{ background: m.gradient }">
                      <q-icon :name="m.icon" size="28px" />
                    </div>
                    <div class="metric-value">{{ m.value }}</div>
                    <div class="metric-label">{{ m.label }}</div>
                  </div>
                </div>
              </section>

              <section v-if="project.testimonial" class="block">
                <h2 class="block-title">Client Feedback</h2>
                <blockquote class="pf-card testimonial">
                  <span class="quote-mark" aria-hidden="true">“</span>
                  <p class="testimonial-text">{{ project.testimonial.quote }}</p>
                  <footer class="testimonial-author">
                    <div class="avatar" :style="{ background: project.testimonial.avatarGradient }">
                      {{ project.testimonial.initials }}
                    </div>
                    <div>
                      <div class="author-name">{{ project.testimonial.name }}</div>
                      <div class="author-role">{{ project.testimonial.role }}</div>
                    </div>
                  </footer>
                </blockquote>
              </section>
            </div>

            <!-- Sidebar -->
            <aside class="sidebar">
              <div class="pf-card sidebar-card">
                <h3 class="sidebar-title">Quick Facts</h3>
                <dl class="facts-list">
                  <div v-for="fact in project.facts" :key="fact.label" class="fact-item">
                    <dt>{{ fact.label }}</dt>
                    <dd>{{ fact.value }}</dd>
                  </div>
                </dl>

                <hr class="divider" />

                <h3 class="sidebar-title">My Role</h3>
                <ul class="role-list">
                  <li v-for="role in project.myRole" :key="role">
                    <q-icon name="check_circle" size="18px" class="role-check" />
                    <span>{{ role }}</span>
                  </li>
                </ul>

                <hr class="divider" />

                <h3 class="sidebar-title">Timeline</h3>
                <ol class="timeline">
                  <li
                    v-for="(phase, index) in project.timeline"
                    :key="phase.name"
                    :class="{
                      'is-done': index <= project.currentPhase,
                      'is-current': index === project.currentPhase,
                    }"
                  >
                    <span class="dot" aria-hidden="true"></span>
                    <div>
                      <div class="phase-name">{{ phase.name }}</div>
                      <div class="phase-date">{{ phase.date }}</div>
                    </div>
                  </li>
                </ol>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <!-- Prev / Next -->
      <nav class="project-nav" aria-label="Project navigation">
        <div class="pf-container">
          <div class="nav-grid">
            <router-link
              v-if="prevProject"
              :to="`/projects/${prevProject.slug}`"
              class="pf-card nav-card"
            >
              <div class="nav-direction">
                <q-icon name="arrow_back" size="18px" />
                <span>Previous Project</span>
              </div>
              <h3>{{ prevProject.title }}</h3>
              <p>{{ prevProject.category }}</p>
            </router-link>
            <span v-else class="nav-spacer"></span>

            <router-link
              v-if="nextProject"
              :to="`/projects/${nextProject.slug}`"
              class="pf-card nav-card nav-card--next"
            >
              <div class="nav-direction">
                <span>Next Project</span>
                <q-icon name="arrow_forward" size="18px" />
              </div>
              <h3>{{ nextProject.title }}</h3>
              <p>{{ nextProject.category }}</p>
            </router-link>
            <router-link v-else to="/projects" class="pf-card nav-card nav-card--next">
              <div class="nav-direction">
                <span>All Work</span>
                <q-icon name="grid_view" size="18px" />
              </div>
              <h3>Back to All Projects</h3>
              <p>Explore more work</p>
            </router-link>
          </div>
        </div>
      </nav>
    </template>

    <!-- Not found -->
    <div v-else-if="error" class="pf-container state-box">
      <h1 class="pf-h2">Project not found</h1>
      <router-link to="/projects" class="pf-link-btn">Back to Projects</router-link>
    </div>

    <!-- Loading -->
    <div v-else class="pf-container state-box">
      <q-spinner color="amber" size="2.5rem" />
    </div>

    <SiteFooter />
  </q-page>
</template>
<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import SiteFooter from '@/components/SiteFooter.vue'
const route = useRoute()

const loading = ref(true)
const error = ref(false)
const project = ref(null)
const prevProject = ref(null)
const nextProject = ref(null)

// All projects data
const allProjects = [
  {
    id: 1,
    slug: 'rsp',
    title: 'Recruitment, Selection and Placement (RSP) System',
    description:
      'A web-based recruitment management platform designed to streamline the application and hiring process. It allows applicants to browse available job vacancies, submit applications online, and track their application progress. The system also provides Human Resource (HR) personnel with tools to manage job postings, review and validate applications, receive applicant submissions, schedule interviews, and conduct applicant assessments through a centralized platform.',
    role: 'Backend Developer',
    period: 'July 2024 – Present',
    category: 'HR Systems',
    gradient: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%)',
    overview: [
      'The Recruitment, Selection and Placement (RSP) System is a web-based recruitment management platform designed to streamline the application and hiring process. It allows applicants to browse available job vacancies, submit applications online, and track their application progress.',
      'The system also provides Human Resource (HR) personnel with tools to manage job postings, review and validate applications, receive applicant submissions, schedule interviews, and conduct applicant assessments through a centralized platform.',
    ],
    challenge:
      'Building a comprehensive recruitment platform that handles multiple user roles (applicants, HR personnel, administrators) with complex workflows for application submission, validation, interview scheduling, and assessment management.',
    challengeDetails: [
      'Complex recruitment workflows with multiple stages and user roles',
      'Need for secure data handling and validation across all inputs',
      'Database design for relational data with complex relationships',
      'API design for frontend and potential mobile integration',
      'Real-time interview scheduling and notification system',
    ],
    solution: [
      'Developed RESTful APIs for applicant information, job postings, and recruitment processes',
      'Managed database structures, relationships, and queries using SQL Server',
      'Implemented comprehensive input validation to ensure accurate and reliable applicant data',
      'Developed backend logic for online applications, application review, and recruitment workflows',
      'Implemented authentication and role-based access control for system users',
      'Integrated backend services with the Quasar frontend',
      'Implemented queue processing for background tasks',
      'Developed API endpoints for interview scheduling and applicant assessments',
      'Debugged, optimized, and maintained backend functionalities',
    ],
    features: [
      {
        title: 'Online Job Application',
        description: 'Applicants can browse and apply for job vacancies online',
        icon: 'work_outline',
        gradient: 'linear-gradient(135deg, #d48b2e, #e8a84a)',
      },
      {
        title: 'Job Posting Management',
        description: 'HR can create, edit, and manage job vacancies',
        icon: 'post_add',
        gradient: 'linear-gradient(135deg, #3da86d, #5bc88a)',
      },
      {
        title: 'Application Review',
        description: 'HR can review, validate, and track applications',
        icon: 'assignment',
        gradient: 'linear-gradient(135deg, #5ba4d4, #7cc4f0)',
      },
      {
        title: 'Interview Scheduling',
        description: 'Automated scheduling and notification system',
        icon: 'event',
        gradient: 'linear-gradient(135deg, #b85dd4, #d48be8)',
      },
      {
        title: 'Applicant Assessment',
        description: 'Tools for conducting and managing assessments',
        icon: 'quiz',
        gradient: 'linear-gradient(135deg, #d45d4e, #e87a6a)',
      },
      {
        title: 'Recruitment Tracking',
        description: 'Monitor applicant progress through the pipeline',
        icon: 'track_changes',
        gradient: 'linear-gradient(135deg, #d4a84e, #e8c47a)',
      },
    ],
    techStack: [
      {
        name: 'Backend',
        icon: 'code',
        gradient: 'linear-gradient(135deg, #d48b2e, #e8a84a)',
        items: ['Laravel', 'PHP', 'SQL Server', 'RESTful API'],
      },
      {
        name: 'Frontend',
        icon: 'web',
        gradient: 'linear-gradient(135deg, #3da86d, #5bc88a)',
        items: ['Quasar Framework', 'Vue.js', 'Pinia'],
      },
      {
        name: 'Database',
        icon: 'storage',
        gradient: 'linear-gradient(135deg, #5ba4d4, #7cc4f0)',
        items: ['SQL Server', 'Database Design', 'Query Optimization'],
      },
      {
        name: 'Background Processing',
        icon: 'schedule',
        gradient: 'linear-gradient(135deg, #b85dd4, #d48be8)',
        items: ['Laravel Queue', 'Background Jobs', 'Task Scheduling'],
      },
      {
        name: 'Testing & Notifications',
        icon: 'verified',
        gradient: 'linear-gradient(135deg, #d45d4e, #e87a6a)',
        items: ['Postman', 'SweetAlert', 'PDFMake'],
      },
    ],
    metrics: [
      {
        label: 'API Endpoints',
        value: '25+',
        icon: 'api',
        gradient: 'linear-gradient(135deg, #d48b2e, #e8a84a)',
      },
      {
        label: 'Database Tables',
        value: '15+',
        icon: 'table_chart',
        gradient: 'linear-gradient(135deg, #3da86d, #5bc88a)',
      },
      {
        label: 'User Roles',
        value: '3+',
        icon: 'people',
        gradient: 'linear-gradient(135deg, #5ba4d4, #7cc4f0)',
      },
      {
        label: 'Status',
        value: 'Maintenance',
        icon: 'build',
        gradient: 'linear-gradient(135deg, #b85dd4, #d48be8)',
      },
    ],
    testimonial: {
      quote:
        'The RSP system streamlined our entire recruitment process. The backend is solid, APIs are well-designed, and the system has been running smoothly in production.',
      name: 'HR Department',
      role: 'Tagum City Hall',
      initials: 'HR',
      avatarGradient: 'linear-gradient(135deg, #d48b2e, #e8a84a)',
    },
    facts: [
      { label: 'Duration', value: 'Jul 2024 – Present' },
      { label: 'Status', value: 'Ongoing Maintenance' },
      { label: 'Role', value: 'Backend Developer' },
      { label: 'Tech Stack', value: 'Laravel, PHP, SQL Server' },
      { label: 'API Endpoints', value: '25+' },
      { label: 'Database Tables', value: '15+' },
    ],
    myRole: [
      'Developed and maintained RESTful APIs for frontend integration',
      'Managed database structures, relationships, and queries',
      'Implemented input validation to ensure data accuracy and integrity',
      'Developed backend logic for system processes and business requirements',
      'Implemented authentication and role-based access control',
      'Integrated backend services with the Quasar frontend',
      'Implemented queue processing for background tasks',
      'Developed API endpoints for interview scheduling and applicant assessments',
      'Debugged, optimized, and maintained backend functionalities',
    ],
    timeline: [
      { name: 'Requirements Analysis', date: 'Jul 2024' },
      { name: 'Database Design', date: 'Aug 2024' },
      { name: 'API Development', date: 'Sep–Nov 2024' },
      { name: 'Testing & Validation', date: 'Dec 2024' },
      { name: 'Deployment', date: 'Jan 2025' },
      { name: 'Ongoing Maintenance', date: 'Current' },
    ],
    currentPhase: 5,
    liveUrl: 'https://tagumcity.gov.ph/rsp/',
    repoUrl: null,
  },
  {
    id: 2,
    slug: 'lnd',
    title: 'Learning and Development (L&D) Management System',
    description:
      'A platform for managing employee training and development activities. It allows HR personnel to organize training programs based on employee competencies, identify skill development needs, and provide learning opportunities to help employees improve their existing skills and acquire new knowledge.',
    role: 'Full-Stack Developer',
    period: '2026 – Present',
    category: 'HR Systems',
    gradient: 'linear-gradient(135deg, #0a0a0a 0%, #1e2d24 100%)',
    overview: [
      'The Learning and Development (L&D) Management System is designed to manage and monitor employee training and development activities. It allows HR personnel to organize training programs based on employee competencies, identify skill development needs, and provide learning opportunities to help employees improve their existing skills and acquire new knowledge.',
      'The system helps track employee participation in training programs, monitor learning progress, manage assessments, and maintain training records to support continuous professional development.',
    ],
    challenge:
      'Building a comprehensive training management system with multiple modules including training programs, competency-based development, assessments, evaluations, and certificate management.',
    challengeDetails: [
      'Multiple modules: training, employee records, assessments, certificates',
      'File upload and document processing for training materials',
      'Complex data relationships between employees, courses, and certifications',
      'API design for both web and mobile application integration',
      'Real-time progress tracking and reporting',
    ],
    solution: [
      'Developed RESTful APIs for frontend and mobile application integration',
      'Designed and managed database tables and relationships',
      'Implemented request validation and data processing',
      'Developed backend logic for training, employee records, assessments, and certificates',
      'Developed frontend components and interfaces using Vue.js and Quasar Framework',
      'Integrated frontend components with backend APIs',
      'Implemented employee training, assessment, and evaluation functionalities',
      'Developed file upload and document management features',
      'Implemented background processing using Laravel Queue',
      'Developed certificate generation and management functionalities',
      'Debugged, tested, and maintained system features',
    ],
    features: [
      {
        title: 'Training Management',
        description: 'Create, organize, and manage training programs',
        icon: 'menu_book',
        gradient: 'linear-gradient(135deg, #d48b2e, #e8a84a)',
      },
      {
        title: 'Competency-Based Development',
        description: 'Training aligned with employee competencies',
        icon: 'psychology',
        gradient: 'linear-gradient(135deg, #3da86d, #5bc88a)',
      },
      {
        title: 'Assessment Engine',
        description: 'Pre-training and post-training assessments',
        icon: 'quiz',
        gradient: 'linear-gradient(135deg, #5ba4d4, #7cc4f0)',
      },
      {
        title: 'Certificate Management',
        description: 'Generate and track employee certificates',
        icon: 'card_membership',
        gradient: 'linear-gradient(135deg, #b85dd4, #d48be8)',
      },
      {
        title: 'File Management',
        description: 'Upload and manage training documents',
        icon: 'folder',
        gradient: 'linear-gradient(135deg, #d45d4e, #e87a6a)',
      },
      {
        title: 'Progress Tracking',
        description: 'Monitor employee learning progress',
        icon: 'analytics',
        gradient: 'linear-gradient(135deg, #d4a84e, #e8c47a)',
      },
    ],
    techStack: [
      {
        name: 'Backend',
        icon: 'code',
        gradient: 'linear-gradient(135deg, #d48b2e, #e8a84a)',
        items: ['Laravel', 'PHP', 'SQL Server', 'RESTful API'],
      },
      {
        name: 'Frontend',
        icon: 'web',
        gradient: 'linear-gradient(135deg, #3da86d, #5bc88a)',
        items: ['Quasar Framework', 'Vue.js', 'Pinia'],
      },
      {
        name: 'Database',
        icon: 'storage',
        gradient: 'linear-gradient(135deg, #5ba4d4, #7cc4f0)',
        items: ['SQL Server', 'Database Design', 'Query Optimization'],
      },
      {
        name: 'Background Processing',
        icon: 'schedule',
        gradient: 'linear-gradient(135deg, #b85dd4, #d48be8)',
        items: ['Laravel Queue', 'Background Jobs', 'Task Scheduling'],
      },
      {
        name: 'Testing & Notifications',
        icon: 'verified',
        gradient: 'linear-gradient(135deg, #d45d4e, #e87a6a)',
        items: ['Postman', 'SweetAlert', 'PDFMake'],
      },
    ],
    metrics: [
      {
        label: 'API Endpoints',
        value: '30+',
        icon: 'api',
        gradient: 'linear-gradient(135deg, #d48b2e, #e8a84a)',
      },
      {
        label: 'Modules',
        value: '5+',
        icon: 'apps',
        gradient: 'linear-gradient(135deg, #3da86d, #5bc88a)',
      },
      {
        label: 'Status',
        value: 'Development',
        icon: 'code',
        gradient: 'linear-gradient(135deg, #5ba4d4, #7cc4f0)',
      },
    ],
    testimonial: {
      quote:
        'The L&D system has transformed how we manage employee training. The backend is robust and the API integration with our mobile app works seamlessly.',
      name: 'Training Department',
      role: 'Tagum City Hall',
      initials: 'TD',
      avatarGradient: 'linear-gradient(135deg, #3da86d, #5bc88a)',
    },
    facts: [
      { label: 'Status', value: 'Ongoing Development' },
      { label: 'Role', value: 'Full-Stack Developer' },
      { label: 'Tech Stack', value: 'Laravel, PHP, SQL Server' },
      { label: 'API Endpoints', value: '30+' },
      { label: 'Modules', value: '5+' },
      { label: 'Features', value: 'Training, Assessment, Certification' },
    ],
    myRole: [
      'Developed RESTful APIs for frontend and mobile application integration',
      'Designed and managed database tables and relationships',
      'Implemented request validation and data processing',
      'Developed backend logic for training, employee records, assessments, and certificates',
      'Developed frontend components and interfaces using Vue.js and Quasar Framework',
      'Integrated frontend components with backend APIs',
      'Implemented employee training, assessment, and evaluation functionalities',
      'Developed file upload and document management features',
      'Implemented background processing using Laravel Queue',
      'Developed certificate generation and management functionalities',
      'Debugged, tested, and maintained system features',
    ],
    timeline: [
      { name: 'Requirements Analysis', date: 'Phase 1' },
      { name: 'Database Design', date: 'Phase 1' },
      { name: 'Core API Development', date: 'Phase 2' },
      { name: 'Assessment & Certification Module', date: 'Phase 2' },
      { name: 'File Management', date: 'Phase 3' },
      { name: 'Testing & Deployment', date: 'Phase 3' },
    ],
    currentPhase: 3,
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: 3,
    slug: 'champ',
    title: 'CHAMP — Patient and Clinic Management System',
    description:
      'A web-based patient and clinic management system designed to streamline patient record management and daily clinic operations. It allows clinic personnel to manage patient information, record doctor consultations, track medical history, and maintain transaction records.',
    role: 'Backend Developer',
    period: 'Sep 2024 – Jan 2025',
    category: 'Healthcare',
    gradient: 'linear-gradient(135deg, #0a0a0a 0%, #1e1a2d 100%)',
    overview: [
      'CHAMP is a web-based patient and clinic management system designed to streamline patient record management and daily clinic operations. It allows clinic personnel to manage patient information, record doctor consultations, track medical history, and maintain transaction records.',
      'The system also includes billing management and laboratory request tracking to help organize patient services and maintain accurate medical and financial records. It serves as a centralized management platform for handling clinic records and administrative transactions.',
    ],
    challenge:
      'Building a comprehensive clinic management system with patient records, consultations, billing, laboratory requests, and medical history tracking while ensuring data privacy and system reliability.',
    challengeDetails: [
      'Patient data privacy and security requirements',
      'Complex billing and transaction management',
      'Laboratory request tracking and status updates',
      'Medical history tracking with doctor consultations',
      'Transaction history and financial record management',
    ],
    solution: [
      'Developed and maintained backend APIs for patient and clinic management',
      'Managed database structures, relationships, and queries',
      'Implemented data validation for patient information and transaction records',
      'Developed backend logic for consultation, billing, and laboratory request processes',
      'Managed patient records and medical history retrieval',
      'Debugged, optimized, and maintained backend functionalities',
      'Ensured reliable data processing and consistency across system transactions',
    ],
    features: [
      {
        title: 'Patient Management',
        description: 'Store and manage patient profiles and information',
        icon: 'person',
        gradient: 'linear-gradient(135deg, #d48b2e, #e8a84a)',
      },
      {
        title: 'Consultation Records',
        description: 'Record doctor consultations and visit info',
        icon: 'medical_services',
        gradient: 'linear-gradient(135deg, #3da86d, #5bc88a)',
      },
      {
        title: 'Billing Management',
        description: 'Handle patient billing and transactions',
        icon: 'receipt',
        gradient: 'linear-gradient(135deg, #5ba4d4, #7cc4f0)',
      },
      {
        title: 'Laboratory Requests',
        description: 'Track lab requests and results',
        icon: 'science',
        gradient: 'linear-gradient(135deg, #b85dd4, #d48be8)',
      },
      {
        title: 'Medical History',
        description: 'Maintain consultation and medical records',
        icon: 'history',
        gradient: 'linear-gradient(135deg, #d45d4e, #e87a6a)',
      },
      {
        title: 'Transaction History',
        description: 'Track billing and payment records',
        icon: 'account_balance',
        gradient: 'linear-gradient(135deg, #d4a84e, #e8c47a)',
      },
    ],
    techStack: [
      {
        name: 'Backend',
        icon: 'code',
        gradient: 'linear-gradient(135deg, #d48b2e, #e8a84a)',
        items: ['Laravel', 'PHP', 'SQL Server', 'RESTful API'],
      },
      {
        name: 'Database',
        icon: 'storage',
        gradient: 'linear-gradient(135deg, #3da86d, #5bc88a)',
        items: ['SQL Server', 'Database Design', 'Query Optimization'],
      },
      {
        name: 'API',
        icon: 'api',
        gradient: 'linear-gradient(135deg, #5ba4d4, #7cc4f0)',
        items: ['RESTful API', 'Postman Testing', 'Data Validation'],
      },
    ],
    metrics: [
      {
        label: 'API Endpoints',
        value: '20+',
        icon: 'api',
        gradient: 'linear-gradient(135deg, #d48b2e, #e8a84a)',
      },
      {
        label: 'Modules',
        value: '6+',
        icon: 'apps',
        gradient: 'linear-gradient(135deg, #3da86d, #5bc88a)',
      },
      {
        label: 'Status',
        value: 'Maintenance',
        icon: 'build',
        gradient: 'linear-gradient(135deg, #5ba4d4, #7cc4f0)',
      },
    ],
    testimonial: {
      quote:
        'CHAMP has significantly improved our clinic operations. Patient records are now easily accessible and billing is streamlined.',
      name: 'Clinic Administration',
      role: 'Tagum City Hall',
      initials: 'CA',
      avatarGradient: 'linear-gradient(135deg, #5ba4d4, #7cc4f0)',
    },
    facts: [
      { label: 'Duration', value: 'Sep 2024 – Jan 2025' },
      { label: 'Status', value: 'Ongoing Maintenance' },
      { label: 'Role', value: 'Backend Developer' },
      { label: 'Tech Stack', value: 'Laravel, PHP, SQL Server' },
      { label: 'API Endpoints', value: '20+' },
      { label: 'Modules', value: '6+' },
    ],
    myRole: [
      'Developed and maintained backend APIs for patient and clinic management',
      'Managed database structures, relationships, and queries',
      'Implemented data validation for patient information and transaction records',
      'Developed backend logic for consultation, billing, and laboratory request processes',
      'Managed patient records and medical history retrieval',
      'Debugged, optimized, and maintained backend functionalities',
      'Ensured reliable data processing and consistency across system transactions',
    ],
    timeline: [
      { name: 'Requirements Analysis', date: 'Sep 2024' },
      { name: 'Database Design', date: 'Oct 2024' },
      { name: 'Core API Development', date: 'Nov 2024' },
      { name: 'Testing & Deployment', date: 'Dec 2024' },
      { name: 'Ongoing Maintenance', date: 'Jan 2025 – Present' },
    ],
    currentPhase: 4,
    liveUrl: 'https://tagumcity.gov.ph/champ/',
    repoUrl: null,
  },
  {
    id: 4,
    slug: 'nutririce',
    title: 'NutriRice — Rice Nutrient Deficiency Detection System',
    description:
      'A rice nutrient deficiency detection system consisting of a mobile application and a web-based administration platform. The mobile app allows users to scan rice plants and detect nutrient deficiencies using a trained ML model. The web admin platform allows monitoring and tracking of detected deficiencies.',
    role: 'Full-Stack Developer',
    period: 'May 2022 – June 2023',
    category: 'Thesis Project',
    gradient: 'linear-gradient(135deg, #0a0a0a 0%, #2d1e2a 100%)',
    overview: [
      'NutriRice is a rice nutrient deficiency detection system consisting of a mobile application and a web-based administration platform.',
      'The mobile application allows users to scan rice plants and detect possible nutrient deficiencies using a trained machine learning model. It provides detection results with probability percentages to help identify potential nutrient deficiencies.',
      'The web-based admin application allows administrators to monitor and track detected nutrient deficiencies by day, month, and year. It also provides management features for maintaining recommendations and solutions to help prevent or address identified nutrient deficiencies.',
    ],
    challenge:
      'Building a cross-platform nutrient detection system that integrates a trained machine learning model with a React Native mobile app and Laravel backend, while providing real-time detection results and admin monitoring capabilities.',
    challengeDetails: [
      'Integrating trained ML model with mobile application',
      'Real-time image processing and detection result display',
      'Cross-platform mobile development with React Native',
      'Admin dashboard for monitoring detection statistics',
      'Recommendation management for nutrient deficiencies',
    ],
    solution: [
      'Developed backend APIs using Laravel to support mobile and web applications',
      'Developed mobile application features using React Native',
      'Implemented API integration between mobile app and Laravel backend',
      'Managed database structures and detection records',
      'Implemented data processing for machine learning detection results',
      'Developed admin functionalities for monitoring nutrient deficiency statistics',
      'Implemented recommendation management features',
      'Integrated ML detection output with application for probability-based results',
      'Tested, debugged, and maintained application functionalities',
    ],
    features: [
      {
        title: 'Rice Nutrient Detection',
        description: 'Scan rice plants to identify nutrient deficiencies',
        icon: 'crop',
        gradient: 'linear-gradient(135deg, #d48b2e, #e8a84a)',
      },
      {
        title: 'Probability-Based Results',
        description: 'Detection results with probability percentages',
        icon: 'analytics',
        gradient: 'linear-gradient(135deg, #3da86d, #5bc88a)',
      },
      {
        title: 'Deficiency Monitoring',
        description: 'Track deficiencies by day, month, year',
        icon: 'timeline',
        gradient: 'linear-gradient(135deg, #5ba4d4, #7cc4f0)',
      },
      {
        title: 'Recommendation Management',
        description: 'Create and manage nutrient deficiency solutions',
        icon: 'edit_note',
        gradient: 'linear-gradient(135deg, #b85dd4, #d48be8)',
      },
      {
        title: 'Admin Dashboard',
        description: 'Monitor detection statistics and trends',
        icon: 'dashboard',
        gradient: 'linear-gradient(135deg, #d45d4e, #e87a6a)',
      },
      {
        title: 'ML Model Integration',
        description: 'Real-time detection with trained model',
        icon: 'smart_toy',
        gradient: 'linear-gradient(135deg, #d4a84e, #e8c47a)',
      },
    ],
    techStack: [
      {
        name: 'Backend',
        icon: 'code',
        gradient: 'linear-gradient(135deg, #d48b2e, #e8a84a)',
        items: ['Laravel', 'PHP', 'SQL Server', 'RESTful API'],
      },
      {
        name: 'Mobile Development',
        icon: 'phone_android',
        gradient: 'linear-gradient(135deg, #3da86d, #5bc88a)',
        items: ['React Native', 'Expo', 'Image Processing'],
      },
      {
        name: 'Database',
        icon: 'storage',
        gradient: 'linear-gradient(135deg, #5ba4d4, #7cc4f0)',
        items: ['SQL Server', 'Database Design', 'Query Optimization'],
      },
      {
        name: 'Machine Learning',
        icon: 'smart_toy',
        gradient: 'linear-gradient(135deg, #b85dd4, #d48be8)',
        items: ['Trained Detection Model', 'Image Classification', 'Probability Scoring'],
      },
      {
        name: 'Testing',
        icon: 'verified',
        gradient: 'linear-gradient(135deg, #d45d4e, #e87a6a)',
        items: ['Postman', 'API Testing', 'Mobile Testing'],
      },
    ],
    metrics: [
      {
        label: 'API Endpoints',
        value: '15+',
        icon: 'api',
        gradient: 'linear-gradient(135deg, #d48b2e, #e8a84a)',
      },
      {
        label: 'Detection Types',
        value: '5+',
        icon: 'category',
        gradient: 'linear-gradient(135deg, #3da86d, #5bc88a)',
      },
      {
        label: 'Status',
        value: 'Completed',
        icon: 'check_circle',
        gradient: 'linear-gradient(135deg, #5ba4d4, #7cc4f0)',
      },
    ],
    testimonial: {
      quote:
        'NutriRice provides an innovative solution for farmers to detect nutrient deficiencies early. The mobile app is intuitive and the admin dashboard provides valuable insights.',
      name: 'Thesis Adviser',
      role: 'Davao del Norte State College',
      initials: 'TA',
      avatarGradient: 'linear-gradient(135deg, #b85dd4, #d48be8)',
    },
    facts: [
      { label: 'Duration', value: 'May 2022 – June 2023' },
      { label: 'Status', value: 'Completed (Thesis)' },
      { label: 'Role', value: 'Full-Stack Developer' },
      { label: 'Tech Stack', value: 'Laravel, React Native, SQL Server' },
      { label: 'API Endpoints', value: '15+' },
      { label: 'ML Model', value: 'Trained Detection' },
    ],
    myRole: [
      'Developed backend APIs using Laravel to support mobile and web applications',
      'Developed mobile application features using React Native',
      'Implemented API integration between mobile app and Laravel backend',
      'Managed database structures and detection records',
      'Implemented data processing for machine learning detection results',
      'Developed admin functionalities for monitoring nutrient deficiency statistics',
      'Implemented recommendation management features',
      'Integrated ML detection output with application for probability-based results',
      'Tested, debugged, and maintained application functionalities',
    ],
    timeline: [
      { name: 'Research & Planning', date: 'May 2022' },
      { name: 'ML Model Training', date: 'Jun–Aug 2022' },
      { name: 'Backend Development', date: 'Sep–Nov 2022' },
      { name: 'Mobile App Development', date: 'Dec 2022 – Feb 2023' },
      { name: 'Integration & Testing', date: 'Mar 2023' },
      { name: 'Final Documentation', date: 'Jun 2023' },
    ],
    currentPhase: 5,
    liveUrl: null,
    repoUrl: null,
  },
]

function loadProject() {
  loading.value = true
  error.value = false

  setTimeout(() => {
    const found = allProjects.find((p) => p.slug === route.params.slug)
    if (found) {
      project.value = found

      const currentIndex = allProjects.findIndex((p) => p.slug === route.params.slug)
      prevProject.value = currentIndex > 0 ? allProjects[currentIndex - 1] : null
      nextProject.value =
        currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null
    } else {
      error.value = true
    }
    loading.value = false
  }, 300)
}

onMounted(() => {
  loadProject()
})

watch(
  () => route.params.slug,
  () => {
    loadProject()
    window.scrollTo(0, 0)
  },
)
</script>
<style scoped>
/* ============ HEADER ============ */
.detail-header {
  padding: 4rem 0 5rem;
  border-bottom: 1px solid #111827;
}

.breadcrumb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  font-size: 0.875rem;
}

.breadcrumb a {
  color: #9ca3af;
  text-decoration: none;
  transition: color 0.2s ease;
}

.breadcrumb a:hover {
  color: #fff;
}

.breadcrumb .sep {
  color: #4b5563;
}

.breadcrumb .current {
  color: #fff;
}

.meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.role-tag {
  padding: 0.25rem 0.75rem;
  font-size: 0.75rem;
  font-weight: 500;
  border-radius: 9999px;
  background: #1f2937;
  color: #d1d5db;
}

.period {
  font-family: monospace;
  font-size: 0.875rem;
  color: #6b7280;
}

.detail-desc {
  max-width: 48rem;
  margin: 0;
  font-size: 1.125rem;
  line-height: 1.8;
  color: #d1d5db;
}

.header-links {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 2rem;
}

/* ============ CONTENT ============ */
.detail-content {
  padding: 4rem 0 5rem;
}

.content-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 340px;
  gap: 3rem;
  align-items: start;
}

.block {
  margin-bottom: 3.5rem;
}

.block-title {
  margin: 0 0 1.5rem;
  font-family: 'Syne', sans-serif;
  font-size: 1.5rem;
  font-weight: 600;
  color: #fff;
}

.sub-title {
  margin: 2rem 0 1rem;
  font-family: 'Syne', sans-serif;
  font-size: 1.125rem;
  font-weight: 600;
  color: #fff;
}

.body-text {
  margin: 0 0 1.25rem;
  line-height: 1.8;
  color: #d1d5db;
}

.bullet-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin: 0;
  padding-left: 1.25rem;
  line-height: 1.7;
  color: #d1d5db;
}

.bullet-list li::marker {
  color: var(--honey-gold);
}

/* Gradient icon boxes */
.gradient-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 0.75rem;
  color: #fff;
  flex-shrink: 0;
}

.gradient-icon--sm {
  width: 2rem;
  height: 2rem;
  border-radius: 0.5rem;
}

.gradient-icon--lg {
  width: 3rem;
  height: 3rem;
  margin: 0 auto 0.75rem;
}

/* Features */
.features-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

.feature-card {
  padding: 1.5rem;
  border-radius: 1rem;
}

.feature-card .gradient-icon {
  margin-bottom: 0.75rem;
}

.feature-card h4 {
  margin: 0 0 0.5rem;
  font-family: 'Syne', sans-serif;
  font-size: 1.125rem;
  font-weight: 600;
  color: #fff;
}

.feature-card p {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.7;
  color: #9ca3af;
}

/* Tech stack */
.tech-categories {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.tech-category-title {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 0 0 1rem;
  font-family: 'Syne', sans-serif;
  font-size: 1.125rem;
  font-weight: 600;
  color: #fff;
}

.tech-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tech-tag {
  padding: 0.25rem 0.75rem;
  font-size: 0.75rem;
  border-radius: 0.375rem;
  background: #1a1a1a;
  border: 1px solid #333;
  color: #d1d5db;
}

/* Metrics */
.results-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
}

.metric-card {
  padding: 1.5rem;
  border-radius: 1rem;
  text-align: center;
}

.metric-value {
  margin-bottom: 0.25rem;
  font-family: 'Syne', sans-serif;
  font-size: clamp(1.5rem, 3vw, 2.25rem);
  font-weight: 700;
  line-height: 1.1;
  color: #fff;
}

.metric-label {
  font-size: 0.875rem;
  color: #9ca3af;
}

/* Testimonial */
.testimonial {
  position: relative;
  margin: 0;
}

.quote-mark {
  position: absolute;
  top: 0.5rem;
  left: 1.5rem;
  font-family: 'Syne', sans-serif;
  font-size: 4rem;
  line-height: 1;
  color: #374151;
}

.testimonial-text {
  position: relative;
  margin: 1.5rem 0;
  font-size: 1.125rem;
  font-style: italic;
  line-height: 1.8;
  color: #d1d5db;
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding-top: 1.5rem;
  border-top: 1px solid #333;
}

.avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  font-family: 'Syne', sans-serif;
  font-weight: 700;
  color: #fff;
  flex-shrink: 0;
}

.author-name {
  font-family: 'Syne', sans-serif;
  font-weight: 600;
  color: #fff;
}

.author-role {
  font-size: 0.875rem;
  color: #9ca3af;
}

/* ============ SIDEBAR ============ */
.sidebar-card {
  position: sticky;
  top: 6rem;
  padding: 1.5rem;
}

.sidebar-title {
  margin: 0 0 1.25rem;
  font-family: 'Syne', sans-serif;
  font-size: 1.125rem;
  font-weight: 600;
  color: #fff;
}

.facts-list {
  display: flex;
  flex-direction: column;
  margin: 0;
}

.fact-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 0;
  border-bottom: 1px solid #1f2937;
}

.fact-item:last-child {
  border-bottom: none;
}

.fact-item dt {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #6b7280;
}

.fact-item dd {
  margin: 0;
  font-weight: 500;
  text-align: right;
  color: #fff;
}

.divider {
  margin: 1.5rem 0;
  border: none;
  border-top: 1px solid #1f2937;
}

.role-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.role-list li {
  display: flex;
  gap: 0.75rem;
  font-size: 0.875rem;
  line-height: 1.5;
  color: #d1d5db;
}

.role-check {
  flex-shrink: 0;
  margin-top: 1px;
  color: var(--honey-gold);
}

/* Timeline */
.timeline {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.timeline li {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
}

.timeline li:not(:last-child)::before {
  content: '';
  position: absolute;
  left: 0.4375rem;
  top: 1rem;
  bottom: -1.25rem;
  width: 1px;
  background: #333;
}

.dot {
  width: 0.875rem;
  height: 0.875rem;
  margin-top: 0.125rem;
  border: 2px solid #333;
  border-radius: 50%;
  background: #000;
  flex-shrink: 0;
  position: relative;
  z-index: 1;
}

.timeline li.is-done .dot {
  border-color: #fff;
  background: #fff;
}

.timeline li.is-current .dot {
  border-color: var(--honey-gold);
  background: var(--honey-gold);
}

.phase-name {
  font-size: 0.875rem;
  font-weight: 500;
  color: #fff;
}

.phase-date {
  font-size: 0.75rem;
  color: #6b7280;
}

/* ============ PREV / NEXT ============ */
.project-nav {
  padding: 3rem 0;
  border-top: 1px solid #111827;
}

.nav-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.nav-card {
  display: block;
  padding: 1.5rem;
  border-radius: 1rem;
  color: inherit;
  text-decoration: none;
}

.nav-card:hover {
  border-color: var(--honey-gold);
}

.nav-card--next {
  text-align: right;
}

.nav-direction {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #9ca3af;
}

.nav-card--next .nav-direction {
  justify-content: flex-end;
}

.nav-card h3 {
  margin: 0;
  font-family: 'Syne', sans-serif;
  font-size: 1.125rem;
  font-weight: 600;
  color: #fff;
}

.nav-card p {
  margin: 0.25rem 0 0;
  font-size: 0.75rem;
  color: #6b7280;
}

/* States */
.state-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  min-height: 50vh;
  text-align: center;
}

/* ============ RESPONSIVE ============ */
@media (max-width: 1024px) {
  .content-grid {
    grid-template-columns: 1fr;
  }

  .sidebar {
    order: -1;
  }

  .sidebar-card {
    position: static;
  }
}

@media (max-width: 768px) {
  .features-grid,
  .nav-grid {
    grid-template-columns: 1fr;
  }
}
</style>
