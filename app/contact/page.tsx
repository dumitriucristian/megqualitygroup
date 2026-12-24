import { ecoUrl, Footer, Header, qualityUrl } from "@/components/site";

export const metadata = {
  title: "Contact | MEG Quality Group",
  description: "Connect with MEG Quality Group and its two brands.",
};

export default function Page() {
  return <>
    <Header />
    <main>
      <section className="contact-hero">
        <div className="shell">
          <span className="eyebrow">CONTACT</span>
          <h1>Let&apos;s start a<br /><em>conversation.</em></h1>
          <p>Choose the team that fits your enquiry. You&apos;ll find dedicated contact options on each brand website.</p>
        </div>
      </section>
      <section className="contact-options section-pad">
        <div className="shell">
          <div className="contact-option">
            <span>01 / SWEDEN</span>
            <div><h2>Property &amp; outdoor services</h2><p>Cleaning, floor care, garden and snow services for homes and businesses.</p></div>
            <a href={qualityUrl} target="_blank" rel="noopener noreferrer">Contact MEG Quality ↗</a>
          </div>
          <div className="contact-option">
            <span>02 / LATIN AMERICA</span>
            <div><h2>Waste &amp; energy solutions</h2><p>Municipal waste management, energy resilience and technical partnerships.</p></div>
            <a href={ecoUrl} target="_blank" rel="noopener noreferrer">Visit MEG EcoSolutions ↗</a>
          </div>
          <div className="contact-option">
            <span>03 / GROUP</span>
            <div><h2>Group enquiries</h2><p>For matters concerning MEG Quality Group AB.</p></div>
            <a href="mailto:contact@megqualitygroup.com">Email the group ↗</a>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </>;
}
