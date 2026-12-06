"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { systemFilters } from "@/data/solutions";
import { industries } from "@/data/industries";
import FilterTabs from "@/components/ui/FilterTabs";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { getHash, getServerHash, searchParamStore, setHash, subscribeHash } from "@/lib/hashStore";
import styles from "./ProjectGrid.module.css";

const [subQ, getQ, getQServer] = searchParamStore("industry");

/**
 * Project cards + Project Modal. With `filters`, shows System / Industry / Location pills
 * (client-side) and a masonry layout. The open project is driven by the URL hash.
 */
export default function ProjectGrid({ projects, filters = false, layout = "grid" }) {
  const hash = useSyncExternalStore(subscribeHash, getHash, getServerHash);
  const queryIndustry = useSyncExternalStore(subQ, getQ, getQServer);
  const [system, setSystem] = useState("all");
  const [industryPick, setIndustry] = useState(null);
  const [location, setLocation] = useState("all");

  const industry = industryPick ?? (industries.some((i) => i.id === queryIndustry) ? queryIndustry : "all");

  const systemOptions = useMemo(() => systemFilters.filter((f) => f.key === "all" || projects.some((p) => p.systemKeys.includes(f.key))), [projects]);
  const industryOptions = useMemo(
    () => [{ key: "all", label: "All" }, ...industries.filter((i) => projects.some((p) => p.industry === i.id)).map((i) => ({ key: i.id, label: i.tile }))],
    [projects]
  );
  const locationOptions = useMemo(() => {
    const states = [...new Set(projects.map((p) => p.state).filter(Boolean))];
    return [{ key: "all", label: "All" }, ...states.map((s) => ({ key: s, label: s }))];
  }, [projects]);

  const visible = projects.filter(
    (p) =>
      (system === "all" || p.systemKeys.includes(system)) &&
      (industry === "all" || p.industry === industry) &&
      (location === "all" || p.state === location)
  );
  const filterKey = `${system}-${industry}-${location}`;
  const open = projects.find((p) => p.id === hash) || null;

  return (
    <>
      {filters && (
        <div className={styles.filters}>
          <FilterTabs label="System" options={systemOptions} value={system} onChange={setSystem} />
          <FilterTabs label="Industry" options={industryOptions} value={industry} onChange={setIndustry} />
          <FilterTabs label="Location" options={locationOptions} value={location} onChange={setLocation} />
          <p className={styles.result} aria-live="polite">
            Showing {visible.length} of {projects.length} projects
          </p>
        </div>
      )}

      {visible.length === 0 ? (
        <p className={styles.empty}>No projects match these filters yet. Try another combination.</p>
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
