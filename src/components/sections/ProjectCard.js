import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { projectLocation } from "@/data/projects";
import styles from "./ProjectCard.module.css";

/** Project card: photo, client, location, system tags, "View details" (opens the modal). */
export default function ProjectCard({ project, onOpen, tall, style, className = "" }) {
  const location = projectLocation(project);
  return (
    <article className={`card ${styles.card} ${className}`} style={style}>
      <div className={`card-media ${styles.media} ${tall ? styles.tall : ""}`}>
        <Image src={project.images[0].src} alt={project.images[0].alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" className={styles.img} />
        <span className={styles.count}>{project.images.length} photos</span>
      </div>
      <div className={styles.body}>
        <p className={styles.headline}>{project.headline}</p>
        <h3 className={`h3 ${styles.client}`}>{project.client}</h3>
        {location && (
          <p className={styles.loc}>
            <MapPin size={15} aria-hidden="true" /> {location}
          </p>
        )}
        <ul className="tag-list">
          {project.systems.slice(0, 4).map((s) => (
            <li key={s} className="tag">
              {s}
            </li>
          ))}
        </ul>
        <button type="button" className={`link-u ${styles.view}`} onClick={() => onOpen(project.id)} aria-haspopup="dialog">
          View details <ArrowUpRight size={16} aria-hidden="true" />
          <span className="sr-only">: {project.client}</span>
        </button>
      </div>
    </article>
  );
}
