import React, { useEffect, useRef, useState } from 'react';
import './SinglePagePortfolio.css';
import myPhoto from '../img/My-photo.png';
import ProjectModal from './ProjectModal';
import {
  CAREER_JOURNEY,
  FEATURED_PROJECT,
  PROJECTS,
  PUBLICATIONS,
  RESEARCH_AREAS,
  SKILL_GROUPS,
  CERTIFICATIONS,
  CONTACT_INFO
} from '../data/portfolioData';

/**
 * Monograph Editorial Portfolio
 *
 * Single-page narrative layout combining Newsreader serif headings,
 * right-margin metric marginalia, Aotearoa Teal light/dark theming,
 * a portal-mounted accessible case-study modal, and 1-click contact copy.
 */
const SinglePagePortfolio = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAcademic, setShowAcademic] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  const triggerRef = useRef(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const openModal = (project) => {
    triggerRef.current = document.activeElement;
    setSelectedProject(project);
  };

  const closeModal = () => setSelectedProject(null);

  const handleCopy = (value, field) => {
    if (navigator && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value);
    }
    setCopiedField(field);
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = setTimeout(() => setCopiedField(null), 2000);
  };

  const flagshipEntry = PROJECTS[0];
  const coreProjects = PROJECTS.filter(
    (p) => p.title !== FEATURED_PROJECT.title && p.category !== 'academic'
  );
  const academicProjects = PROJECTS.filter((p) => p.category === 'academic');

  const scrollToProjects = () => {
    const el = document.getElementById('section-projects');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <div className="sp-root sp-layout--monograph">
      {/* Editorial Masthead */}
      <section id="section-home" className="sp-hero sp-hero-monograph">
        <div className="sp-container sp-mono-grid">
          <div className="sp-mono-main">
            <div className="sp-kicker">
              WELLINGTON, NEW ZEALAND · PERMANENT RESIDENT · {new Date().getFullYear()}
            </div>
            <h1 className="sp-display-serif">
              Binke Xu — <em>Software &amp; Data Engineer</em> working on public-sector analytics and practical data systems.
            </h1>
            <p className="sp-lead-serif">
              Currently interning with the{' '}
              <strong>Data Strategy &amp; Operational Products team at the Ministry of Social Development (ARG Programme)</strong>,
              following an MSc in Artificial Intelligence (Distinction) and two peer-reviewed IEEE papers with Manaaki Whenua – Landcare Research.
            </p>
            <div className="sp-cta-row">
              <button className="btn btn-primary" onClick={scrollToProjects}>
                Read Selected Work ↓
              </button>
              <a href={CONTACT_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                LinkedIn ↗
              </a>
              <a href={CONTACT_INFO.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                GitHub ↗
              </a>
              <a href={`mailto:${CONTACT_INFO.email}`} className="btn btn-outline">
                Email
              </a>
            </div>
          </div>

          <aside className="sp-mono-margin sp-hero-aside">
            <img src={myPhoto} alt="Binke Xu" className="sp-portrait-mono" />
            <div className="sp-margin-caption">
              <strong>Current Focus</strong>
              <span>Snowflake dimensional modelling, labour-market analytics, and production Python/React systems.</span>
            </div>
          </aside>
        </div>
      </section>

      {/* Chapter I: Experience & Education */}
      <section id="section-experience" className="sp-chapter">
        <div className="sp-container">
          <div className="sp-chapter-head">
            <span className="sp-kicker">CHAPTER I</span>
            <h2 className="sp-section-title">Experience &amp; Education</h2>
            <p className="sp-section-sub">
              Public-sector analytics, healthcare operations, and AI research in Wellington.
            </p>
          </div>

          <div className="sp-experience-list">
            {CAREER_JOURNEY.map((item) => (
              <div key={`${item.institution}-${item.title}`} className="sp-mono-grid sp-entry-row">
                <div className="sp-mono-main">
                  <div className="sp-entry-top">
                    <span className="sp-entry-period">{item.period}</span>
                    <span className={`sp-entry-badge ${item.badgeType === 'work' ? 'is-work' : 'is-edu'}`}>
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="sp-entry-title">{item.title}</h3>
                  <p className="sp-entry-org">
                    {item.institution} · {item.location}
                  </p>
                  <p className="sp-entry-summary">{item.summary}</p>
                  {item.skills && item.skills.length > 0 && (
                    <div className="sp-chip-row">
                      {item.skills.map((skill) => (
                        <span key={skill} className="sp-chip">{skill}</span>
                      ))}
                    </div>
                  )}
                </div>
                {item.marginNote && (
                  <aside className="sp-mono-margin sp-margin-note">
                    {item.marginNote}
                  </aside>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chapter II: Flagship & Engineering Systems */}
      <section id="section-projects" className="sp-chapter">
        <div className="sp-container">
          <div className="sp-chapter-head">
            <span className="sp-kicker">CHAPTER II</span>
            <h2 className="sp-section-title">Flagship &amp; Systems</h2>
            <p className="sp-section-sub">
              Production data platforms, local-first AI tools, and published computer vision research.
            </p>
          </div>

          <div className="sp-projects-block">
            <article className="sp-mono-grid sp-flagship-split">
              <div className="sp-mono-main sp-flagship-body">
                <div className="sp-flagship-head">
                  <span className="sp-tag-warm">FLAGSHIP · {FEATURED_PROJECT.year}</span>
                  <span className="sp-mono-muted">{FEATURED_PROJECT.role}</span>
                </div>
                <h3 className="sp-flagship-title">{FEATURED_PROJECT.title}</h3>
                <p className="sp-flagship-copy">{FEATURED_PROJECT.caseStudy.solution}</p>
                <div className="sp-chip-row">
                  {FEATURED_PROJECT.technologies.slice(0, 6).map((tech) => (
                    <span key={tech} className="sp-chip">{tech}</span>
                  ))}
                </div>
                <div className="sp-cta-row">
                  <a
                    href={FEATURED_PROJECT.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-compact-sp"
                  >
                    Live Demo ↗
                  </a>
                  <button
                    className="btn btn-outline btn-compact-sp"
                    onClick={() => openModal(flagshipEntry)}
                    aria-label={`Explore case study for ${FEATURED_PROJECT.title}`}
                  >
                    Explore Case Study ↗
                  </button>
                  <a
                    href={FEATURED_PROJECT.codeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-compact-sp"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>

              <aside className="sp-mono-margin sp-telemetry-panel">
                <div className="sp-kicker">VERIFIED SYSTEM METRICS</div>
                <dl className="sp-telemetry-list">
                  {FEATURED_PROJECT.metrics.map((m) => (
                    <div key={m.label} className="sp-telemetry-row">
                      <dt>{m.label}</dt>
                      <dd>{m.value}</dd>
                    </div>
                  ))}
                </dl>
              </aside>
            </article>

            <div className="sp-systems-grid">
              {coreProjects.map((project) => (
                <article key={project.title} className="sp-system-card">
                  <div className="sp-system-meta">
                    <span className="sp-system-type">{project.type}</span>
                    <span className="sp-mono-muted">{project.year}</span>
                  </div>
                  <h3 className="sp-system-title">{project.title}</h3>
                  {project.metricPills && project.metricPills.length > 0 && (
                    <div className="sp-proof-strip">
                      {project.metricPills.map((pill) => (
                        <span key={pill} className="sp-proof-pill">{pill}</span>
                      ))}
                    </div>
                  )}
                  <p className="sp-system-desc">{project.description}</p>
                  <div className="sp-chip-row">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span key={tech} className="sp-chip">{tech}</span>
                    ))}
                  </div>
                  <div className="sp-system-actions">
                    <button
                      className="sp-link-btn"
                      onClick={() => openModal(project)}
                      aria-label={`Explore case study for ${project.title}`}
                    >
                      Case Study ↗
                    </button>
                    {project.codeLink && (
                      <a
                        href={project.codeLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sp-link-plain"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <div className="sp-archive-wrap">
              <button
                className="sp-archive-toggle"
                onClick={() => setShowAcademic((prev) => !prev)}
                aria-expanded={showAcademic}
              >
                <span>{showAcademic ? '▾' : '▸'} Earlier University Projects ({academicProjects.length})</span>
                <span className="sp-mono-muted">2020 – 2021</span>
              </button>

              {showAcademic && (
                <div className="sp-archive-list">
                  {academicProjects.map((project) => (
                    <div key={project.title} className="sp-archive-row">
                      <div>
                        <strong className="sp-archive-name">{project.title}</strong>
                        <span className="sp-archive-desc">{project.description}</span>
                      </div>
                      <div className="sp-archive-meta">
                        <span className="sp-mono-muted">{project.year}</span>
                        <button
                          className="sp-link-btn"
                          onClick={() => openModal(project)}
                          aria-label={`Explore case study for ${project.title}`}
                        >
                          Details ↗
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Chapter III: Peer-Reviewed Research */}
      <section id="section-publications" className="sp-chapter">
        <div className="sp-container">
          <div className="sp-chapter-head">
            <span className="sp-kicker">CHAPTER III</span>
            <h2 className="sp-section-title">Peer-Reviewed Research</h2>
            <p className="sp-section-sub">
              IEEE conference publications in evolutionary neural architecture search and remote sensing.
            </p>
          </div>

          <div className="sp-pub-list">
            {PUBLICATIONS.map((pub) => (
              <article key={pub.doi} className="sp-mono-grid sp-pub-row">
                <div className="sp-mono-main">
                  <div className="sp-entry-top">
                    <span className="sp-entry-period">{pub.year}</span>
                    <span className="sp-entry-badge is-work">{pub.type}</span>
                  </div>
                  <h3 className="sp-pub-title">{pub.title}</h3>
                  <p className="sp-pub-venue">{pub.journal}</p>
                  <p className="sp-pub-authors">
                    {pub.authors.split(', ').map((author, i, arr) => (
                      <span key={author}>
                        {author.includes('Binke Xu') ? <strong>{author}</strong> : author}
                        {i < arr.length - 1 ? ', ' : ''}
                      </span>
                    ))}
                  </p>
                  <p className="sp-entry-summary">{pub.abstract}</p>
                  <div className="sp-pub-footer">
                    <span className="sp-mono-muted">DOI: {pub.doi}</span>
                    <a
                      href={pub.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sp-link-plain"
                    >
                      IEEE Xplore ↗
                    </a>
                  </div>
                </div>
                {pub.marginNote && (
                  <aside className="sp-mono-margin sp-margin-note">
                    {pub.marginNote}
                  </aside>
                )}
              </article>
            ))}

            <div className="sp-chip-row sp-research-areas">
              {RESEARCH_AREAS.map((area) => (
                <span key={area} className="sp-chip">{area}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Chapter IV: Technical Capabilities */}
      <section id="section-skills" className="sp-chapter">
        <div className="sp-container">
          <div className="sp-chapter-head">
            <span className="sp-kicker">CHAPTER IV</span>
            <h2 className="sp-section-title">Technical Capabilities</h2>
            <p className="sp-section-sub">
              Data platforms, machine learning systems, full-stack engineering, and verified Azure credentials.
            </p>
          </div>

          <div className="sp-skills-wrap">
            <div className="sp-skills-grid">
              {SKILL_GROUPS.map((group) => (
                <div key={group.id} className="sp-skill-col">
                  <h3 className="sp-skill-heading">{group.title}</h3>
                  <p className="sp-skill-desc">{group.description}</p>
                  <div className="sp-chip-row">
                    {group.items.map((skill) => (
                      <span key={skill} className="sp-chip">{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="sp-certs-row">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.name} className="sp-cert-item">
                  <div>
                    <span className="sp-kicker">MICROSOFT CERTIFIED · {cert.year}</span>
                    <h4 className="sp-cert-title">{cert.name}</h4>
                    <p className="sp-cert-desc">{cert.description}</p>
                  </div>
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sp-link-plain"
                  >
                    Verify ↗
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Chapter V: Correspondence */}
      <section id="section-contact" className="sp-chapter">
        <div className="sp-container">
          <div className="sp-chapter-head">
            <span className="sp-kicker">CHAPTER V</span>
            <h2 className="sp-section-title">Get In Touch</h2>
            <p className="sp-section-sub">
              Open to Data Engineering, Analytics Engineering, ML Systems, and Full-Stack roles in Wellington &amp; NZ.
            </p>
          </div>

          <div className="sp-contact-grid">
            <div className="sp-contact-cell">
              <span className="sp-kicker">EMAIL</span>
              <p className="sp-contact-value">{CONTACT_INFO.email}</p>
              <div className="sp-contact-actions">
                <a href={`mailto:${CONTACT_INFO.email}`} className="sp-link-plain">Send Email ↗</a>
                <button
                  type="button"
                  className={`sp-copy-btn ${copiedField === 'email' ? 'copied' : ''}`}
                  onClick={() => handleCopy(CONTACT_INFO.email, 'email')}
                  aria-label="Copy email address"
                >
                  {copiedField === 'email' ? 'Copied! ✓' : 'Copy'}
                </button>
              </div>
            </div>

            <div className="sp-contact-cell">
              <span className="sp-kicker">LINKEDIN</span>
              <p className="sp-contact-value">linkedin.com/in/binke-xu-</p>
              <div className="sp-contact-actions">
                <a
                  href={CONTACT_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sp-link-plain"
                >
                  Open Profile ↗
                </a>
                <a
                  href={CONTACT_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sp-link-plain"
                >
                  GitHub ↗
                </a>
              </div>
            </div>

            <div className="sp-contact-cell">
              <span className="sp-kicker">LOCATION &amp; WORK RIGHTS</span>
              <p className="sp-contact-value">{CONTACT_INFO.location}</p>
              <span className="sp-mono-muted">{CONTACT_INFO.workRights}</span>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={closeModal}
        triggerRef={triggerRef}
      />
    </div>
  );
};

export default SinglePagePortfolio;
