"use client";

import Modal from "@/components/ui/Modal";
import Gallery from "@/components/ui/Gallery";
import { ButtonRow } from "@/components/ui/Button";
import { projectLocation, projectTitle } from "@/data/projects";
import { getIndustry } from "@/data/industries";
import { ctas } from "@/data/navigation";
import styles from "./ProjectModal.module.css";

/**
 * Project modal (replaces case-study pages). Desktop: gallery left, details right, sized to one
 * viewport. Below 1024px: single column, gallery above the content.
 */
export default function ProjectModal({ project, onClose }) {
  return (
    <Modal open={!!project} onClose={onClose} label={project ? projectTitle(project) : ""} size="split">
      {project && <ProjectBody key={project.id} project={project} />}
    </Modal>
  );
}

function ProjectBody({ project }) {
  const industry = project.industry ? getIndustry(project.industry)?.title : null;
  const details = [
    ["Client", project.client],
    ["Location", projectLocation(project)],
    ["Industry", industry],
    ["Year completed", project.year],
    ["Scale", project.scale],
    ["Scope", project.scope],
  ].filter(([, v]) => v);
  const story = [
    ["The challenge", project.challenge],
    ["Our solution", project.solution],
    ["The result", project.result],
  ].filter(([, v]) => v);

  return (
    <div className={styles.body}>
      <div className={styles.media}>
        <Gallery images={project.images} note={project.representative ? "Representative imagery" : null} fill />
      </div>

      <div className={styles.content} data-lenis-prevent>
        <p className="eyebrow">Project</p>
        <h2 className={styles.title}>{projectTitle(project)}</h2>

        <dl className={styles.details}>
          {details.map(([k, v]) => (
            <div key={k} className={styles.detail}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
          <div className={`${styles.detail} ${styles.wide}`}>
            <dt>Systems</dt>
            <dd>
              <ul className="tag-list">
                {project.systems.map((s) => (
                  <li key={s} className="tag tag--accent">
                    {s}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>

        {story.length > 0 && (
          <div className={styles.story}>
            {story.map(([k, v]) => (
              <div key={k}>
                <h3 className={styles.storyHead}>{k}</h3>
                <p className="muted">{v}</p>
              </div>
            ))}
          </div>
        )}

        {project.quote && <blockquote className={styles.quote}>“{project.quote}”</blockquote>}

        <div className={styles.cta}>
          <p className={styles.ctaText}>Planning a similar project?</p>
          <ButtonRow buttons={[ctas.startConversation, ctas.whatsapp]} />
        </div>
      </div>
    </div>
  );
}
