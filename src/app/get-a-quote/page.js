import { contactPage } from "@/data/contact";
import { pageMeta } from "@/lib/seo";
import ContactView from "@/components/sections/ContactView";

export const metadata = pageMeta(contactPage.seo, "/get-a-quote", contactPage.heroImage);

// Same page as /contact; the quote form is scrolled into view and focused.
export default function GetAQuotePage() {
  return <ContactView focusForm crumb="Get a Quote" />;
}
