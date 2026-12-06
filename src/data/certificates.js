import { C } from "@/lib/media";

// Only the PDF files in seed-assets/Certificate (image files there are ignored).
// Titles are cleaned from the file names.
export const certificates = [
  { file: "2.apollo-2009.pdf", title: "Apollo", year: "2009" },
  { file: "5.siemens-2011.pdf", title: "Siemens", year: "2011" },
  { file: "7.promatt-2007.pdf", title: "Promatt", year: "2007" },
  { file: "15.sabari inn-2010.pdf", title: "Sabari Inn", year: "2010" },
  { file: "14.sabari foundatioN-2012.pdf", title: "Sabari Foundation", year: "2012" },
  { file: "3.GEM GROVE-2012.pdf", title: "Gem Grove", year: "2012" },
  { file: "1.1 Work Completion Certificate -sabari varanasi-2018 NEW.pdf", title: "Work Completion Certificate – Sabari, Varanasi", year: "2018" },
  { file: "9.work completion - borg warner.pdf", title: "Work Completion – BorgWarner", year: null },
  { file: "24.IOCL - Completion Testing & Commissioning Ack.pdf", title: "IOCL – Completion, Testing & Commissioning Acknowledgement", year: null },
  { file: "30 madura caots qty and completion report.pdf", title: "Madura Coats – Quantity & Completion Report", year: null },
  { file: "4.baashyam pc report.pdf", title: "Baashyaam – Practical Completion Report", year: null },
  { file: "Parle hyd completion and hand over report  ACK.pdf", title: "Parle Hyderabad – Completion & Handover Report", year: null },
].map((c) => ({ ...c, href: C(c.file) }));
