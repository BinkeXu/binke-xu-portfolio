import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import './Projects.css';

/**
 * Accessible Portal-Mounted Project Case-Study Modal
 *
 * Shared across Classic Projects view and all Single-Page layouts.
 * Handles Escape dismissal, Tab focus trapping, body scroll lock,
 * and focus restoration to the triggering control on close.
 */
const ProjectModal = ({ project, onClose, triggerRef }) => {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) {
      document.body.style.overflow = '';
      return undefined;
    }

    const previousTrigger = triggerRef ? triggerRef.current : null;
    document.body.style.overflow = 'hidden';
    if (closeBtnRef.current) {
      closeBtnRef.current.focus();
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      if (previousTrigger && typeof previousTrigger.focus === 'function') {
        previousTrigger.focus();
      }
    };
  }, [project, onClose, triggerRef]);

  if (!project || typeof document === 'undefined') {
    return null;
  }

  const openExternal = (url) => {
    if (typeof url === 'string' && url.trim().length > 0) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return createPortal(
    <div
      className="project-modal-backdrop"
      onClick={onClose}
      role="presentation"
    >
      <div
        ref={dialogRef}
        className="project-modal-dialog"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
      >
        <div className="modal-header">
          <div className="modal-title-group">
            <div className="modal-badges">
              <span className="modal-badge-type">{project.type}</span>
              <span className="modal-badge-year">{project.year}</span>
            </div>
            <h3 id="modal-project-title" className="modal-title">{project.title}</h3>
          </div>
          <button
            ref={closeBtnRef}
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close project details modal"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className="modal-body">
          <p className="modal-description">{project.description}</p>

          <div className="modal-section">
            <h4 className="modal-section-title">Technologies Used</h4>
            <div className="modal-tech-tags">
              {project.technologies.map((tech, idx) => (
                <span key={idx} className="modal-tech-tag">{tech}</span>
              ))}
            </div>
          </div>

          {project.features && project.features.length > 0 && (
            <div className="modal-section">
              <h4 className="modal-section-title">Key Engineering Features</h4>
              <ul className="modal-list features-list">
                {project.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>
          )}

          {project.highlights && project.highlights.length > 0 && (
            <div className="modal-section">
              <h4 className="modal-section-title">Measurable Highlights &amp; Business Impact</h4>
              <ul className="modal-list highlights-list">
                {project.highlights.map((highlight, idx) => (
                  <li key={idx}>{highlight}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <div className="modal-actions">
            {project.demoLink && (
              <button
                className="btn btn-demo"
                onClick={() => openExternal(project.demoLink)}
                aria-label={`View live demo for ${project.title}`}
              >
                <span className="pulsing-live-dot mini"></span>
                Live Demo ↗
              </button>
            )}
            {project.codeLink && (
              <button
                className="btn btn-secondary"
                onClick={() => openExternal(project.codeLink)}
                aria-label={`View code for ${project.title}`}
              >
                View Code ↗
              </button>
            )}
          </div>
          <button
            className="btn-modal-done"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ProjectModal;
