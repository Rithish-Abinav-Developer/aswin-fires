import { homePage } from "@/data/home";
import CtaBand from "@/components/ui/CtaBand";
import { CallbackForm } from "@/components/sections/QuoteForm";

/** The site-wide closing CTA (heading, text and call-back form), shared by the home and inner pages. */
export default function SiteCta() {
  const { heading, text } = homePage.closing;
  return (
    <CtaBand heading={heading} text={text}>
      <CallbackForm />
    </CtaBand>
  );
}
