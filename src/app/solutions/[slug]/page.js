import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getSolution, solutions } from "@/data/solutions";
import { pageMeta } from "@/lib/seo";
import SolutionPageTemplate from "@/components/sections/SolutionPageTemplate";
import styles from "./page.module.css";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) return {};
  return pageMeta(s.seo, `/solutions/${s.slug}`, s.heroImage);
}

/**
 * Every slug is prerendered by generateStaticParams; reading `params` inside <Suspense> keeps
 * navigations instant (the dark header placeholder only shows if a page isn't cached yet).
 */
export default function SolutionPage({ params }) {
  return (
    <Suspense fallback={<div className={styles.placeholder} aria-hidden="true" />}>
      <SolutionContent params={params} />
    </Suspense>
  );
}

async function SolutionContent({ params }) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();
  return <SolutionPageTemplate solution={solution} />;
}
