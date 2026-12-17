import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { PageIntro } from "@/components/contact/PageIntro";
import { ContactFormSection } from "@/components/contact/ContactFormSection";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Mohd Irfan, Senior Frontend / Full Stack Developer in New Delhi — e-mail, phone, WhatsApp or LinkedIn.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main id="main" className="w-full overflow-x-clip font-sans">
      <PageIntro />
      <ContactFormSection />
    </main>
  );
}
