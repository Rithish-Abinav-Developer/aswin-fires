import { contactPage } from "@/data/contact";
import { pageMeta } from "@/lib/seo";
import ContactView from "@/components/sections/ContactView";

export const metadata = pageMeta(contactPage.seo, "/contact", contactPage.heroImage);

export default function ContactPage() {
  return <ContactView variant="contact" />;
}
