"use client";

import { useId, useMemo, useState, useSyncExternalStore } from "react";
import { ChevronDown } from "lucide-react";
import { industries } from "@/data/industries";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { getHash, getServerHash, searchParamStore, setHash, subscribeHash } from "@/lib/hashStore";
import styles from "./ProjectGrid.module.css";

const [subQ, getQ, getQServer] = searchParamStore("industry");

/**
 * Project cards + Project Modal. With `heading`, shows a heading row: title on the left and an
 * Industry dropdown on the right (client-side; ?industry= preselects it). The open project is
 * driven by the URL hash.
 */
export default function ProjectGrid({ projects, heading, layout = "grid" }) {
  const hash = useSyncExternalStore(subscribeHash, getHash, getServerHash);
  const queryIndustry = useSyncExternalStore(subQ, getQ, getQServer);
  const [industryPick, setIndustry] = useState(null);
  const selectId = useId();

  const industry = industryPick ?? (industries.some((i) => i.id === queryIndustry) ? queryIndustry : "all");

  const industryOptions = useMemo(
    () => [{ key: "all", label: "All industries" }, ...industries.filter((i) => projects.some((p) => p.industry === i.id)).map((i) => ({ key: i.id, label: i.tile }))],
    [projects]
  );

  const visible = projects.filter((p) => industry === "all" || p.industry === industry);
  const filterKey = industry;
  const open = projects.find((p) => p.id === hash) || null;

  return (
    <>
      {heading && (
        <div className={styles.head}>
          <SectionHeading heading={heading} className={styles.title} />
          <div className={styles.filter}>
            <label htmlFor={selectId} className={styles.filterLabel}>
              Industry
            </label>
            <div className={styles.selectWrap}>
              <select id={selectId} className={styles.select} value={industry} onChange={(e) => setIndustry(e.target.value)}>
                {industryOptions.map((o) => (
                  <option key={o.key} value={o.key}>
                    {o.label}
                  </option>
                ))}
              </select>
              <ChevronDown size={18} className={styles.chev} aria-hidden="true" />
            </div>
            <p className={styles.result} aria-live="polite">
              {visible.length} of {projects.length} projects
            </p>
          </div>
        </div>
      )}

      {visible.length === 0 ? (
        <p className={styles.empty}>No projects in this industry yet. Try another industry.</p>
      ) : (
        <div className={layout === "masonry" ? styles.masonry : styles.grid}>
          {visible.map((p, i) => (
            <div key={`${filterKey}-${p.id}`} className={styles.item} style={{ "--i": Math.min(i, 8) }}>
              <ProjectCard project={p} onOpen={setHash} tall={layout === "masonry" && i % 3 === 1} />
            </div>
          ))}
        </div>
      )}

      <ProjectModal project={open} onClose={() => setHash("")} />
    </>
  );
}
