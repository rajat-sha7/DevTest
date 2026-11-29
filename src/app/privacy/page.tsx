import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { LEGAL_UPDATED, SITE, SITE_HOST, socialMeta } from "@/lib/site";

const PATH = "/privacy";
const title = "Privacy Policy";
const description = `How ${SITE.name} handles your data: no account, no tracking, and your progress stays in your own browser.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: PATH },
  ...socialMeta(`${title} | ${SITE.name}`, description, PATH),
};

export default function PrivacyPage() {
  const mail = `mailto:${SITE.contactEmail}`;
  return (
    <LegalPage path={PATH} title={title} description={description} updated={LEGAL_UPDATED}>
      <p>
        {SITE.name} ({SITE_HOST}) is a free site for practising frontend interview questions. We built it to work
        without collecting personal information. This policy explains what little data is involved and where it goes.
      </p>

      <h2>The short version</h2>
      <ul>
        <li>There are no accounts, sign-ups, ads or analytics trackers.</li>
        <li>Your progress, bookmarks, notes and settings are saved in your own browser and never sent to us.</li>
        <li>Like any website, our hosting provider briefly processes technical data (such as your IP address) to serve pages.</li>
        <li>We do not sell or share personal data.</li>
      </ul>

      <h2>Data stored in your browser</h2>
      <p>
        The site uses your browser&apos;s local storage, not cookies, to remember things on your device. This includes:
      </p>
      <ul>
        <li>Study progress: questions marked as mastered or for review, bookmarks and notes.</li>
        <li>Work in the coding round and playground, so you don&apos;t lose it when you reload.</li>
        <li>Preferences, such as text-to-speech language and speed, and whether you dismissed the announcement bar.</li>
      </ul>
      <p>
        This data stays on your device. We cannot see it, and it is not linked to you. You can delete it at any time by
        clearing site data for {SITE_HOST} in your browser settings. The study app also lets you export a backup file and
        import it again. That file is created on your device and is only shared if you choose to share it.
      </p>

      <h2>Data processed when you visit</h2>
      <h3>Hosting</h3>
      <p>
        The site is hosted on Vercel. When your browser requests a page, Vercel receives standard technical information
        such as your IP address, browser type and the page requested. This is used to deliver the site, protect it
        from abuse and keep it running. It is handled under{" "}
        <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Vercel&apos;s privacy policy</a>.
      </p>
      <h3>AI features and rate limiting</h3>
      <p>
        Some features, such as the AI deep-dive and the Hindi text-to-speech translation, generate text using an AI model
        from Groq. These requests are sent from our server, not your browser, and contain only the built-in question
        and answer content. Nothing you type is included. Groq does not receive your IP address or any personal
        information from us.
      </p>
      <p>
        To stop these features from being overused, our server keeps a short-lived, in-memory count of requests per IP
        address. It is not written to a database. It is cleared automatically within about an hour and is not used for
        any other purpose.
      </p>
      <h3>Fonts</h3>
      <p>
        Fonts are loaded from Google Fonts. Your browser therefore connects to Google&apos;s servers, which receive your IP
        address and browser details. See{" "}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google&apos;s privacy policy</a>.
      </p>
      <h3>Code you run</h3>
      <p>
        Code in the playground and coding round runs inside your own browser. It is not uploaded to or stored on our
        servers.
      </p>

      <h2>Cookies</h2>
      <p>
        {SITE.name} does not set cookies for tracking or advertising. The only data kept on your device is the local
        storage described above, which is needed for the features you use.
      </p>

      <h2>Links to other sites</h2>
      <p>
        Answers may link to external sites, such as documentation or a web search for a related topic. Those sites have
        their own privacy practices, which this policy does not cover.
      </p>

      <h2>Children</h2>
      <p>
        The site is intended for people preparing for technical interviews and is not directed at children under 13. We
        do not knowingly collect personal information from anyone.
      </p>

      <h2>Your rights</h2>
      <p>
        Because we don&apos;t hold personal data about you, there is usually nothing for us to access, correct or delete.
        Your browser data is fully under your control. If you have a question or a request about your data, email{" "}
        <a href={mail}>{SITE.contactEmail}</a> and we will respond as soon as we can.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        If the way the site handles data changes, for example by adding analytics or accounts, we will update this page
        and the &ldquo;Last updated&rdquo; date above before the change takes effect.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy: <a href={mail}>{SITE.contactEmail}</a>.
      </p>
    </LegalPage>
  );
}
