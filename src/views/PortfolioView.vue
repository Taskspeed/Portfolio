<template>
  <div class="portfolio-page">
    <div class="portfolio-layout">
      <!-- Left Column - Profile -->
      <aside class="profile-column">
        <div class="profile-content">
          <div class="profile-image-wrapper">
            <img src="/images/profile/profile.jpg" alt="Cliford Millan" class="profile-image" />
          </div>

          <div class="profile-info">
            <h1 class="profile-name">Cliford Millan</h1>
            <p class="profile-title">Backend Developer</p>

            <div class="profile-links">
              <!-- GitHub -->
              <a
                href="https://github.com/Taskspeed"
                target="_blank"
                rel="noopener noreferrer"
                class="profile-link"
              >
                <svg class="link-icon" viewBox="0 0 16 16" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
                  />
                </svg>
                <span>Taskspeed</span>
              </a>

              <!-- Facebook -->
              <a
                href="https://www.facebook.com/ClifordMillan2002"
                target="_blank"
                rel="noopener noreferrer"
                class="profile-link"
              >
                <svg class="link-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
                  />
                </svg>
                <span>Cliford Millan</span>
              </a>

              <!-- OnlineJobs.ph -->
              <a
                href="https://v2.onlinejobs.ph/jobseekers/info/4480603"
                target="_blank"
                rel="noopener noreferrer"
                class="profile-link"
              >
                <q-icon name="work_outline" size="20px" class="link-icon" />
                <span>OnlineJobs.ph</span>
              </a>

              <!-- Email -->
              <a
                href="mailto:clifordmandabonmillan@gmail.com"
                class="profile-link profile-link--email"
              >
                <q-icon name="mail_outline" size="20px" class="link-icon" />
                <span>clifordmandabonmillan@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      </aside>

      <!-- Right Column - Projects -->
      <main class="projects-column">
        <!-- Professional Summary -->
        <section class="summary-section">
          <h2 class="section-title">Professional Summary</h2>
          <p class="summary-text">
            A Laravel Backend Developer specializing in RESTful API development and management
            system development. Experienced in building reliable backend solutions, designing and
            managing databases, implementing data validation, and developing business logic to
            support efficient system operations. Skilled in Laravel, PHP, MySQL, and SQL Server,
            with a strong focus on API integration, data security, and backend performance.
            Passionate about building scalable, maintainable, and efficient applications that solve
            real-world business needs.
          </p>
        </section>

        <h2 class="section-title projects-title">Projects</h2>

        <div class="projects-list">
          <!-- Project 1: RSP -->
          <article class="project-card">
            <header class="project-header">
              <h3>
                <a
                  href="https://tagumcity.gov.ph/rsp/"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="project-title-link"
                >
                  Recruitment, Selection and Placement (RSP) System
                  <q-icon name="open_in_new" size="18px" class="project-title-icon" />
                </a>
              </h3>
              <div class="project-meta">
                <span class="meta-item">
                  <q-icon name="calendar_today" size="16px" />
                  July 25, 2024
                </span>
                <span class="meta-item">
                  <q-icon name="person" size="16px" />
                  Backend Developer
                </span>
                <span class="meta-item">
                  <q-icon name="category" size="16px" />
                  Recruitment & Applicant Management
                </span>
              </div>
            </header>

            <section class="project-section">
              <h4>Project Overview</h4>
              <p>
                The Recruitment, Selection and Placement (RSP) System is a web-based recruitment
                management platform designed to streamline the application and hiring process. It
                allows applicants to browse available job vacancies, submit applications online, and
                track their application progress.
              </p>
              <p>
                The system also provides Human Resource (HR) personnel with tools to manage job
                postings, review and validate applications, receive applicant submissions, schedule
                interviews, and conduct applicant assessments through a centralized platform.
              </p>
            </section>

            <section class="project-section">
              <h4>Key System Features</h4>
              <ul class="feature-list">
                <li>
                  <strong>Online Job Application</strong> — Allows applicants to apply for available
                  job vacancies through the system.
                </li>
                <li>
                  <strong>Job Posting Management</strong> — Displays and manages available job
                  vacancies and recruitment opportunities.
                </li>
                <li>
                  <strong>Application Management</strong> — Enables HR personnel to receive, review,
                  and validate submitted applications.
                </li>
                <li>
                  <strong>Applicant Validation</strong> — Allows HR to verify applicant information
                  and submitted requirements.
                </li>
                <li>
                  <strong>Interview Scheduling</strong> — Supports the scheduling and management of
                  applicant interviews.
                </li>
                <li>
                  <strong>Applicant Assessment</strong> — Provides functionality for conducting and
                  managing applicant assessments.
                </li>
                <li>
                  <strong>Recruitment Tracking</strong> — Helps HR monitor applicant progress
                  throughout the recruitment process.
                </li>
              </ul>
            </section>

            <section class="project-section">
              <h4>My Contributions — Backend Developer</h4>
              <p>
                Responsible for developing and maintaining the backend functionalities of the RSP
                system, focusing on API development, database management, data validation, and
                backend business logic.
              </p>
              <ul class="contribution-list">
                <li>
                  Developed RESTful APIs to manage applicant information, job postings, and
                  recruitment processes.
                </li>
                <li>Designed and managed database structures, relationships, and queries.</li>
                <li>
                  Implemented request validation to ensure accurate and reliable applicant data.
                </li>
                <li>
                  Developed backend logic for online applications, application review, and
                  recruitment workflows.
                </li>
                <li>Implemented authentication and role-based access control for system users.</li>
                <li>Integrated backend services with the Quasar frontend.</li>
                <li>Implemented queue processing for background tasks.</li>
                <li>Developed API endpoints for interview scheduling and applicant assessments.</li>
                <li>Debugged, optimized, and maintained backend functionalities.</li>
              </ul>
            </section>

            <section class="project-section tech-stack-section">
              <h4>Technology Stack</h4>
              <div class="tech-grid">
                <div class="tech-category">
                  <span class="tech-label">Backend</span>
                  <span class="tech-values">Laravel, PHP</span>
                </div>
                <div class="tech-category">
                  <span class="tech-label">Frontend</span>
                  <span class="tech-values">Quasar Framework, Vue.js</span>
                </div>
                <div class="tech-category">
                  <span class="tech-label">State Management</span>
                  <span class="tech-values">Pinia</span>
                </div>
                <div class="tech-category">
                  <span class="tech-label">Database</span>
                  <span class="tech-values">Microsoft SQL Server</span>
                </div>
                <div class="tech-category">
                  <span class="tech-label">API Architecture</span>
                  <span class="tech-values">RESTful API</span>
                </div>
                <div class="tech-category">
                  <span class="tech-label">Background Processing</span>
                  <span class="tech-values">Laravel Queue</span>
                </div>
                <div class="tech-category">
                  <span class="tech-label">API Testing</span>
                  <span class="tech-values">Postman</span>
                </div>
                <div class="tech-category">
                  <span class="tech-label">Notifications</span>
                  <span class="tech-values">SweetAlert</span>
                </div>
                <div class="tech-category">
                  <span class="tech-label">PDF Generation</span>
                  <span class="tech-values">PDFMake</span>
                </div>
              </div>
            </section>

            <section class="project-section status-section">
              <h4>Project Status</h4>
              <div class="status-grid">
                <div class="status-item">
                  <span class="status-label">Development Completed</span>
                  <span class="status-value">April 27, 2025</span>
                </div>
                <div class="status-item">
                  <span class="status-label">Current Responsibility</span>
                  <span class="status-value">Ongoing Maintenance & Backend Improvements</span>
                </div>
              </div>
            </section>
          </article>

          <!-- Project 2: L&D -->
          <article class="project-card">
            <header class="project-header">
              <h3>Learning and Development (L&D) Management System</h3>
              <div class="project-meta">
                <span class="meta-item">
                  <q-icon name="calendar_today" size="16px" />
                  2026
                </span>
                <span class="meta-item">
                  <q-icon name="person" size="16px" />
                  Full-Stack Developer
                </span>
                <span class="meta-item">
                  <q-icon name="category" size="16px" />
                  Employee Training & Development
                </span>
              </div>
            </header>

            <section class="project-section">
              <h4>Project Overview</h4>
              <p>
                The Learning and Development (L&D) Management System is designed to manage and
                monitor employee training and development activities. It allows HR personnel to
                organize training programs based on employee competencies, identify skill
                development needs, and provide learning opportunities to help employees improve
                their existing skills and acquire new knowledge.
              </p>
              <p>
                The system helps track employee participation in training programs, monitor learning
                progress, manage assessments, and maintain training records to support continuous
                professional development.
              </p>
            </section>

            <section class="project-section">
              <h4>Key System Features</h4>
              <ul class="feature-list">
                <li>
                  <strong>Employee Training Tracking</strong> — Monitors employee participation and
                  training history.
                </li>
                <li>
                  <strong>Training Management</strong> — Allows HR personnel to create, organize,
                  and manage training programs.
                </li>
                <li>
                  <strong>Competency-Based Development</strong> — Supports training programs aligned
                  with employee competencies and development needs.
                </li>
                <li>
                  <strong>Skills Development</strong> — Helps employees improve existing skills and
                  acquire new knowledge.
                </li>
                <li>
                  <strong>Assessment Management</strong> — Manages pre-training and post-training
                  assessments to evaluate employee learning.
                </li>
                <li>
                  <strong>Training Evaluation</strong> — Collects feedback and evaluates the
                  effectiveness of training programs.
                </li>
                <li>
                  <strong>Certificate Management</strong> — Manages employee training certificates
                  and completion records.
                </li>
                <li>
                  <strong>Training Records</strong> — Maintains employee learning and development
                  history.
                </li>
              </ul>
            </section>

            <section class="project-section">
              <h4>My Contributions — Full-Stack Developer</h4>
              <p>
                Responsible for developing and maintaining both frontend and backend functionalities
                of the system, including API development, database management, user interface
                implementation, and business logic.
              </p>
              <ul class="contribution-list">
                <li>Developed RESTful APIs for employee training and development processes.</li>
                <li>Designed and managed database structures, relationships, and queries.</li>
                <li>Implemented backend validation and business logic.</li>
                <li>
                  Developed frontend components and interfaces using Vue.js and Quasar Framework.
                </li>
                <li>Integrated frontend components with backend APIs.</li>
                <li>Implemented employee training, assessment, and evaluation functionalities.</li>
                <li>Developed file upload and document management features.</li>
                <li>Implemented background processing using Laravel Queue.</li>
                <li>Developed certificate generation and management functionalities.</li>
                <li>Debugged, tested, and maintained system features.</li>
              </ul>
            </section>

            <section class="project-section tech-stack-section">
              <h4>Technology Stack</h4>
              <div class="tech-grid">
                <div class="tech-category">
                  <span class="tech-label">Backend</span>
                  <span class="tech-values">Laravel, PHP</span>
                </div>
                <div class="tech-category">
                  <span class="tech-label">Frontend</span>
                  <span class="tech-values">Quasar Framework, Vue.js</span>
                </div>
                <div class="tech-category">
                  <span class="tech-label">State Management</span>
                  <span class="tech-values">Pinia</span>
                </div>
                <div class="tech-category">
                  <span class="tech-label">Database</span>
                  <span class="tech-values">Microsoft SQL Server</span>
                </div>
                <div class="tech-category">
                  <span class="tech-label">API Architecture</span>
                  <span class="tech-values">RESTful API</span>
                </div>
                <div class="tech-category">
                  <span class="tech-label">Background Processing</span>
                  <span class="tech-values">Laravel Queue</span>
                </div>
                <div class="tech-category">
                  <span class="tech-label">API Testing</span>
                  <span class="tech-values">Postman</span>
                </div>
                <div class="tech-category">
                  <span class="tech-label">Notifications</span>
                  <span class="tech-values">SweetAlert</span>
                </div>
                <div class="tech-category">
                  <span class="tech-label">PDF Generation</span>
                  <span class="tech-values">PDFMake</span>
                </div>
              </div>
            </section>

            <section class="project-section status-section">
              <h4>Project Status</h4>
              <div class="status-grid">
                <div class="status-item">
                  <span class="status-label">Development</span>
                  <span class="status-value">Ongoing</span>
                </div>
                <div class="status-item">
                  <span class="status-label">Current Responsibility</span>
                  <span class="status-value"
                    >Feature Development, Maintenance & Backend Improvements</span
                  >
                </div>
              </div>
            </section>
          </article>

          <!-- Project 3: CHAMP -->
          <article class="project-card">
            <header class="project-header">
              <h3>
                <a
                  href="https://tagumcity.gov.ph/champ/"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="project-title-link"
                >
                  CHAMP — Patient and Clinic Management System
                  <q-icon name="open_in_new" size="18px" class="project-title-icon" />
                </a>
              </h3>
              <div class="project-meta">
                <span class="meta-item">
                  <q-icon name="calendar_today" size="16px" />
                  September 2024
                </span>
                <span class="meta-item">
                  <q-icon name="person" size="16px" />
                  Backend Developer
                </span>
                <span class="meta-item">
                  <q-icon name="category" size="16px" />
                  Patient & Clinic Management
                </span>
              </div>
            </header>

            <section class="project-section">
              <h4>Project Overview</h4>
              <p>
                CHAMP is a web-based patient and clinic management system designed to streamline
                patient record management and daily clinic operations. It allows clinic personnel to
                manage patient information, record doctor consultations, track medical history, and
                maintain transaction records.
              </p>
              <p>
                The system also includes billing management and laboratory request tracking to help
                organize patient services and maintain accurate medical and financial records. It
                serves as a centralized management platform for handling clinic records and
                administrative transactions.
              </p>
            </section>

            <section class="project-section">
              <h4>Key System Features</h4>
              <ul class="feature-list">
                <li>
                  <strong>Patient Information Management</strong> — Stores and manages patient
                  profiles and personal information.
                </li>
                <li>
                  <strong>Consultation Management</strong> — Records patient consultations and
                  doctor visit information.
                </li>
                <li>
                  <strong>Billing Management</strong> — Handles patient billing, service charges,
                  and transaction records.
                </li>
                <li>
                  <strong>Laboratory Request Management</strong> — Allows medical assistants to
                  manage and track laboratory requests.
                </li>
                <li>
                  <strong>Medical History Tracking</strong> — Maintains patient consultation history
                  and medical records.
                </li>
                <li>
                  <strong>Transaction History</strong> — Tracks and manages previous patient
                  transactions and billing records.
                </li>
              </ul>
            </section>

            <section class="project-section">
              <h4>My Contributions — Backend Developer</h4>
              <p>
                Responsible for developing and maintaining backend functionalities, focusing on API
                operations, database management, data validation, and system reliability.
              </p>
              <ul class="contribution-list">
                <li>Developed and maintained backend APIs for patient and clinic management.</li>
                <li>Managed database structures, relationships, and queries.</li>
                <li>
                  Implemented data validation for patient information and transaction records.
                </li>
                <li>
                  Developed backend logic for consultation, billing, and laboratory request
                  processes.
                </li>
                <li>Managed patient records and medical history retrieval.</li>
                <li>Debugged, optimized, and maintained backend functionalities.</li>
                <li>
                  Ensured reliable data processing and consistency across system transactions.
                </li>
              </ul>
            </section>

            <section class="project-section tech-stack-section">
              <h4>Technology Stack</h4>
              <div class="tech-grid">
                <div class="tech-category">
                  <span class="tech-label">Backend</span>
                  <span class="tech-values">Laravel, PHP</span>
                </div>
                <div class="tech-category">
                  <span class="tech-label">Database</span>
                  <span class="tech-values">Microsoft SQL Server</span>
                </div>
                <div class="tech-category">
                  <span class="tech-label">API Architecture</span>
                  <span class="tech-values">RESTful API</span>
                </div>
                <div class="tech-category">
                  <span class="tech-label">API Testing</span>
                  <span class="tech-values">Postman</span>
                </div>
              </div>
            </section>

            <section class="project-section status-section">
              <h4>Project Status</h4>
              <div class="status-grid">
                <div class="status-item">
                  <span class="status-label">Development Completed</span>
                  <span class="status-value">January 2025</span>
                </div>
                <div class="status-item">
                  <span class="status-label">Development Period</span>
                  <span class="status-value">September 2024 — January 2025</span>
                </div>
                <div class="status-item">
                  <span class="status-label">Current Responsibility</span>
                  <span class="status-value">Ongoing Maintenance & Backend Improvements</span>
                </div>
              </div>
            </section>
          </article>

          <!-- Project 4: NutriRice -->
          <article class="project-card">
            <header class="project-header">
              <h3>NutriRice — Rice Nutrient Deficiency Detection System</h3>
              <div class="project-meta">
                <span class="meta-item">
                  <q-icon name="calendar_today" size="16px" />
                  May 2022
                </span>
                <span class="meta-item">
                  <q-icon name="person" size="16px" />
                  Full-Stack Developer
                </span>
                <span class="meta-item">
                  <q-icon name="category" size="16px" />
                  Thesis Project — Mobile Application & Web-Based Management System
                </span>
              </div>
            </header>

            <section class="project-section">
              <h4>Project Overview</h4>
              <p>
                NutriRice is a rice nutrient deficiency detection system consisting of a mobile
                application and a web-based administration platform.
              </p>
              <p>
                The mobile application allows users to scan rice plants and detect possible nutrient
                deficiencies using a trained machine learning model. It provides detection results
                with probability percentages to help identify potential nutrient deficiencies.
              </p>
              <p>
                The web-based admin application allows administrators to monitor and track detected
                nutrient deficiencies by day, month, and year. It also provides management features
                for maintaining recommendations and solutions to help prevent or address identified
                nutrient deficiencies.
              </p>
            </section>

            <section class="project-section">
              <h4>Key System Features</h4>
              <ul class="feature-list">
                <li>
                  <strong>Rice Nutrient Deficiency Detection</strong> — Allows users to scan rice
                  plants using the mobile application to identify possible nutrient deficiencies.
                </li>
                <li>
                  <strong>Probability-Based Detection</strong> — Displays detection results with
                  probability percentages generated by the machine learning model.
                </li>
                <li>
                  <strong>Deficiency Monitoring</strong> — Enables administrators to monitor and
                  track detected nutrient deficiencies by day, month, and year.
                </li>
                <li>
                  <strong>Recommendation Management</strong> — Allows administrators to create and
                  manage recommendations for identified nutrient deficiencies.
                </li>
                <li>
                  <strong>Prevention and Treatment Recommendations</strong> — Provides suggested
                  actions to help prevent or address detected nutrient deficiencies.
                </li>
                <li>
                  <strong>Detection Records</strong> — Maintains records of detected nutrient
                  deficiencies for monitoring and analysis.
                </li>
              </ul>
            </section>

            <section class="project-section">
              <h4>My Contributions — Full-Stack Developer</h4>
              <p>
                Responsible for developing the backend services, mobile application integration, and
                web-based administration functionalities of the NutriRice system.
              </p>
              <ul class="contribution-list">
                <li>
                  Developed backend APIs using Laravel to support mobile application and web
                  application functionalities.
                </li>
                <li>Developed mobile application features using React Native.</li>
                <li>
                  Implemented API integration between the mobile application and Laravel backend.
                </li>
                <li>Managed database structures and detection records.</li>
                <li>Implemented data processing for machine learning detection results.</li>
                <li>
                  Developed admin functionalities for monitoring nutrient deficiency statistics.
                </li>
                <li>Implemented recommendation management features.</li>
                <li>
                  Integrated the machine learning detection output with the application to display
                  probability-based results.
                </li>
                <li>Tested, debugged, and maintained application functionalities.</li>
              </ul>
            </section>

            <section class="project-section tech-stack-section">
              <h4>Technology Stack</h4>
              <div class="tech-grid">
                <div class="tech-category">
                  <span class="tech-label">Backend</span>
                  <span class="tech-values">Laravel, PHP</span>
                </div>
                <div class="tech-category">
                  <span class="tech-label">Mobile Development</span>
                  <span class="tech-values">React Native</span>
                </div>
                <div class="tech-category">
                  <span class="tech-label">Database</span>
                  <span class="tech-values">Microsoft SQL Server</span>
                </div>
                <div class="tech-category">
                  <span class="tech-label">API Architecture</span>
                  <span class="tech-values">RESTful API</span>
                </div>
                <div class="tech-category">
                  <span class="tech-label">API Testing</span>
                  <span class="tech-values">Postman</span>
                </div>
                <div class="tech-category">
                  <span class="tech-label">Machine Learning</span>
                  <span class="tech-values">Trained Detection Model</span>
                </div>
              </div>
            </section>

            <section class="project-section status-section">
              <h4>Project Status</h4>
              <div class="status-grid">
                <div class="status-item">
                  <span class="status-label">Development Completed</span>
                  <span class="status-value">March 2023</span>
                </div>
                <div class="status-item">
                  <span class="status-label">Development Period</span>
                  <span class="status-value">May 2022 — June 2023</span>
                </div>
                <div class="status-item">
                  <span class="status-label">Project Type</span>
                  <span class="status-value">Academic Thesis Project</span>
                </div>
              </div>
            </section>
          </article>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup></script>

<style scoped>
/* ============================================================================
   PORTFOLIO PAGE - Two Column Layout
   Black background, white text, no navbar
============================================================================ */

.portfolio-page {
  background: #000;
  color: #fff;
  min-height: 100vh;
  padding: 0;
  margin: 0;
}

:root {
  --accent-gold: #d4af37;
  --profile-bg: #0a0a0a;
  --card-bg: #0a0a0a;
  --border-subtle: #1a1a1a;
  --border-dim: #222222;
  --text-primary: #ffffff;
  --text-secondary: #a0a0a0;
  --text-subtle: #666666;
}

/* Two Column Layout */
.portfolio-layout {
  display: grid;
  grid-template-columns: 320px minmax(0, 1fr);
  min-height: 100vh;
  max-width: 100vw;
}

/* Left Column - Profile */
.profile-column {
  background: var(--profile-bg);
  border-right: 1px solid var(--border-dim);
  padding: 3rem 2rem;
  position: sticky;
  top: 0;
  height: 100vh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

.profile-content {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  max-width: 280px;
  margin: 0 auto;
  width: 100%;
}

/* Profile Image */
.profile-image-wrapper {
  width: 160px;
  height: 160px;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid var(--accent-gold);
  margin: 0 auto;
  flex-shrink: 0;
  box-shadow: 0 4px 20px rgba(212, 175, 55, 0.15);
}

.profile-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Profile Info */
.profile-info {
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.profile-name {
  font-family: 'Syne', 'Space Grotesk', sans-serif;
  font-size: 1.75rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.2;
  color: var(--text-primary);
  margin: 0;
}

.profile-title {
  font-size: 0.95rem;
  color: var(--text-secondary);
  font-weight: 400;
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

/* Profile Links */
.profile-links {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  margin-top: 1rem;
  align-items: stretch;
  text-align: left;
}

.profile-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-width: 0;
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  text-align: left;
  transition: color 0.2s ease;
}

.profile-link span {
  min-width: 0;
  overflow-wrap: anywhere;
}

.profile-link--email {
  font-size: 0.8rem;
}

.profile-link:focus-visible {
  outline: 1px solid var(--text-subtle);
  outline-offset: 4px;
  border-radius: 4px;
}

.profile-link:hover {
  color: var(--accent-gold);
}

.link-icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

/* Right Column - Projects */
.projects-column {
  padding: 3rem 4rem;
  overflow-y: auto;
  max-height: 100vh;
  min-width: 0;
}

/* Summary Section */
.summary-section {
  margin-bottom: 3rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid var(--border-dim);
}

.section-title {
  font-family: 'Syne', 'Space Grotesk', sans-serif;
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.3;
  color: var(--text-primary);
  margin: 0 0 1rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.summary-text {
  font-size: 0.95rem;
  line-height: 1.8;
  color: var(--text-secondary);
  margin: 0;
  max-width: none;
  width: 100%;
  text-align: left;
}

.projects-title {
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
}

/* Projects List */
.projects-list {
  display: flex;
  flex-direction: column;
  gap: 3rem;
}

/* Project Card */
.project-card {
  background: var(--card-bg);
  border-left: 3px solid var(--accent-gold);
  border-radius: 12px;
  padding: 2.5rem;
  transition: border-left-color 0.2s ease, box-shadow 0.2s ease;
}

.project-card:hover {
  border-left-color: var(--accent-gold);
  box-shadow: 0 8px 32px rgba(212, 175, 55, 0.15);
}

/* Project Header */
.project-header {
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--border-dim);
}

.project-header h3 {
  font-family: 'Syne', 'Space Grotesk', sans-serif;
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 1rem;
  line-height: 1.3;
}

/* Clickable Project Title */
.project-title-link {
  color: inherit;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: color 0.2s ease;
}

.project-title-link:hover {
  color: var(--accent-gold);
  text-decoration: underline;
  text-underline-offset: 4px;
}

.project-title-icon {
  color: var(--text-subtle);
  transition:
    transform 0.2s ease,
    color 0.2s ease;
}

.project-title-link:hover .project-title-icon {
  color: var(--accent-gold);
  transform: translate(2px, -2px);
}

.project-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 1.5rem;
}

.meta-item {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.8rem;
  color: var(--text-secondary);
  background: #111;
  padding: 0.35rem 0.75rem;
  border-radius: 6px;
  border: 1px solid var(--border-dim);
  transition: border-color 0.2s ease;
}

.meta-item:hover {
  border-color: var(--accent-gold);
}

.meta-item q-icon {
  color: var(--text-subtle);
  font-size: 14px !important;
}

/* Project Sections */
.project-section {
  margin-bottom: 2rem;
  position: relative;
}

.project-section:last-child {
  margin-bottom: 0;
}

.project-section h4 {
  font-family: 'Syne', 'Space Grotesk', sans-serif;
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 1rem;
  letter-spacing: 0.05em;
}

.project-section h4::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -0.5rem;
  width: 32px;
  height: 2px;
  background: var(--accent-gold);
}

.project-section p {
  font-size: 0.9rem;
  line-height: 1.75;
  color: var(--text-secondary);
  margin: 0 0 1rem;
  max-width: none;
  width: 100%;
}

.project-section p:last-child {
  margin-bottom: 0;
}

.project-section strong {
  color: var(--text-primary);
}

/* Feature List */
.feature-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.feature-list li {
  font-size: 0.9rem;
  line-height: 1.7;
  color: var(--text-secondary);
  padding-left: 1.5rem;
  position: relative;
}

.feature-list li::before {
  content: '─';
  position: absolute;
  left: 0;
  color: var(--accent-gold);
  font-weight: 600;
  font-size: 0.75em;
}

/* Contribution List */
.contribution-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.contribution-list li {
  font-size: 0.875rem;
  line-height: 1.7;
  color: var(--text-secondary);
  padding-left: 1.5rem;
  position: relative;
}

.contribution-list li::before {
  content: '─';
  position: absolute;
  left: 0;
  color: var(--accent-gold);
  font-weight: 600;
}

/* Tech Stack Grid */
.tech-stack-section {
  background: #050505;
  border-left: 3px solid var(--accent-gold);
  border-radius: 0 8px 8px 0;
  padding: 1.5rem;
  margin-top: 1rem;
}

.tech-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 0.75rem;
}

.tech-category {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.75rem;
  background: #111;
  border: 1px solid var(--border-dim);
  border-radius: 6px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.tech-category:hover {
  border-color: var(--accent-gold);
  box-shadow: 0 4px 16px rgba(212, 175, 55, 0.1);
}

.tech-label {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-subtle);
  font-weight: 500;
}

.tech-values {
  font-size: 0.85rem;
  color: #ddd;
  font-weight: 400;
}

/* Status Section */
.status-section {
  background: #050505;
  border-left: 3px solid var(--accent-gold);
  border-radius: 0 8px 8px 0;
  padding: 1.5rem;
  margin-top: 1rem;
}

.status-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.status-item {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 1rem;
  background: #111;
  border: 1px solid var(--border-dim);
  border-radius: 6px;
  transition: border-color 0.2s ease;
}

.status-item:hover {
  border-color: var(--accent-gold);
}

.status-label {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-subtle);
  font-weight: 500;
}

.status-value {
  font-size: 0.85rem;
  color: var(--text-primary);
  font-weight: 400;
}

/* Scrollbar Styling */
.profile-column::-webkit-scrollbar,
.projects-column::-webkit-scrollbar {
  width: 6px;
}

.profile-column::-webkit-scrollbar-track,
.projects-column::-webkit-scrollbar-track {
  background: #000;
}

.profile-column::-webkit-scrollbar-thumb,
.projects-column::-webkit-scrollbar-thumb {
  background: #222;
  border-radius: 3px;
}

.profile-column::-webkit-scrollbar-thumb:hover,
.projects-column::-webkit-scrollbar-thumb:hover {
  background: #333;
}

/* Responsive */
@media (max-width: 1200px) {
  .portfolio-layout {
    grid-template-columns: 280px minmax(0, 1fr);
  }

  .projects-column {
    padding: 2.5rem 3rem;
  }
}

@media (max-width: 1024px) {
  .portfolio-layout {
    grid-template-columns: minmax(0, 1fr);
  }

  .profile-column {
    position: relative;
    height: auto;
    min-height: auto;
    border-right: none;
    border-bottom: 1px solid #222;
    padding: 2.5rem 2rem;
  }

  .profile-content {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    align-items: flex-start;
    gap: 2rem;
    max-width: none;
  }

  .profile-image-wrapper {
    width: 120px;
    height: 120px;
  }

  .profile-info {
    text-align: left;
    flex: 1;
    min-width: 200px;
  }

  .projects-column {
    padding: 2.5rem 3rem;
    max-height: none;
  }
}

@media (max-width: 768px) {
  .profile-column {
    padding: 2rem 1.5rem;
  }

  .profile-content {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .profile-info {
    text-align: center;
  }

  .projects-column {
    padding: 2rem 1.5rem;
  }

  .project-card {
    padding: 1.5rem;
  }

  .tech-grid {
    grid-template-columns: 1fr;
  }

  .status-grid {
    grid-template-columns: 1fr;
  }
}

/* Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  .profile-link,
  .project-title-link,
  .project-title-icon {
    transition: none;
  }
}
</style>
