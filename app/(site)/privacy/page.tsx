import { Legal } from "@/components/site/Legal";
import { getSettings } from "@/lib/data";
import { fullAddress } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

export const revalidate = 3600;
export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "How Aurum Reality collects, uses and protects your personal data, including cookies and your rights under India's Digital Personal Data Protection Act, 2023.",
  path: "/privacy",
});

export default async function Privacy() {
  const s = await getSettings();
  return (
    <Legal title="Privacy Policy" path="/privacy" updated="7 December 2026">
      <p>This policy explains what personal data {s.brand_name} (&quot;we&quot;, &quot;us&quot;) collects when you use this website or enquire about property, why we collect it, and the choices you have. We process personal data in line with India&apos;s Digital Personal Data Protection Act, 2023 (DPDP Act).</p>

      <h2>Who we are</h2>
      <p>{s.brand_name} is a real estate advisory based at {fullAddress(s)}. For any privacy question or request, email <a href={`mailto:${s.email}`}>{s.email}</a> or call {s.phone}.</p>

      <h2>What we collect</h2>
      <ul>
        <li>Details you give us through our enquiry and callback forms: name, phone, email, what you&apos;re looking for (for example area, property type, budget and timeline), your country if you live abroad, and your message.</li>
        <li>Details you share with us directly over WhatsApp, phone, email or Instagram.</li>
        <li>How you found us (for example the advertising campaign or website that referred you) and the page you first landed on.</li>
        <li>Technical data your browser sends, such as device type and pages viewed, used to keep the site secure and working.</li>
      </ul>
      <p>We never ask for identity documents, bank details or payment information through this website.</p>

      <h2>How we use it</h2>
      <ul>
        <li>To respond to your enquiry and share suitable properties or advice.</li>
        <li>To arrange viewings, video calls and documentation support.</li>
        <li>To send occasional updates about new inventory, only if you&apos;ve asked for them.</li>
        <li>To understand which of our advertising works, if you accept marketing cookies (see below).</li>
        <li>To meet legal, tax and record-keeping obligations in India.</li>
      </ul>
      <p>We rely on your consent, which you give when you submit a form or message us. You can withdraw it at any time.</p>

      <h2 id="cookies">Cookies and advertising</h2>
      <p>Essential cookies and browser storage keep the site working (for example, remembering your cookie choice). With your permission, we also use the Meta Pixel, a tool from Meta Platforms that tells us when visitors who saw our Facebook or Instagram ads visit the site or send an enquiry. This shares technical data such as your browser, pages viewed and the fact that you submitted an enquiry with Meta. It does not share your name, phone or message.</p>
      <p>The Meta Pixel only loads if you choose &quot;Accept&quot; on the cookie banner. To change your choice, clear this site&apos;s data in your browser and the banner will appear again.</p>

      <h2>Who we share it with</h2>
      <p>We don&apos;t sell your personal data. We share it only where needed to serve you: with a property&apos;s owner or developer when you ask us to progress an enquiry, and with service providers who host our website and database (Vercel, Supabase), send our email (Resend) and store our records (Google Workspace). They process data only on our instructions. We may also disclose information where the law requires it.</p>

      <h2>How long we keep it</h2>
      <p>We keep enquiry records for as long as needed to serve you and to meet legal record-keeping requirements, then delete or anonymise them. You can ask us to delete your data sooner.</p>

      <h2>Your rights</h2>
      <p>Under the DPDP Act you can ask us to access a summary of your data, correct or update it, erase it, or stop contacting you, and you can withdraw consent at any time. You can also nominate someone to exercise these rights on your behalf. Email <a href={`mailto:${s.email}`}>{s.email}</a> and we&apos;ll respond within a reasonable time. If you&apos;re not satisfied with our response, you may complain to the Data Protection Board of India.</p>

      <h2>Grievance contact</h2>
      <p>{s.founder_name}, {s.brand_name}: <a href={`mailto:${s.email}`}>{s.email}</a>, {s.phone}.</p>

      <h2>Security</h2>
      <p>Forms are sent over an encrypted connection and stored in an access-controlled database. No system is perfectly secure, so please don&apos;t send sensitive documents or financial details through the website.</p>

      <h2>Changes</h2>
      <p>We may update this policy as our services change. The date at the top always shows the current version.</p>
    </Legal>
  );
}
