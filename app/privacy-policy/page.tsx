import type { Metadata } from "next";
import { MAILTO } from "@/components/projects";

export const metadata: Metadata = {
  title: "Privacy Policy | UBConcept",
  description: "UBConcept's privacy policy - how we collect, use, and protect your personal information when you use our website and software development services.",
  robots: {
    index: true,
    follow: true,
  },
};

const EFFECTIVE_DATE = "December 15, 2026";

export default function PrivacyPage() {
  return (
    <>
      <section className="page-hero" id="home">
        <div className="container">
          <div className="section-label green">Legal</div>

          <h1 className="page-title">
            Privacy Policy<span className="accent">.</span>
          </h1>

          <div className="page-hero-meta">
            <p className="page-intro">
              How we collect, use, and protect your personal information when you browse our site and use our software development services.
            </p>
            <span className="page-count">Effective {EFFECTIVE_DATE}</span>
          </div>
        </div>
      </section>

      <section className="privacy-content" aria-labelledby="privacy-heading">
        <div className="container">
          <h2 id="privacy-heading" className="sr-only">Privacy Policy</h2>

          <div className="reveal">
            <div className="section-label" style={{ marginBottom: "16px" }}>
              Introduction
            </div>
            <p className="privacy-intro">
              UBConcept understands the importance of privacy and is committed to safeguarding your personal information and maintaining the trust of our consumers. This document outlines how we process your information when you browse and interact with our site as well as when you use our software development services. By utilizing our website and services, you accordingly undertake the provisions of this policy.
            </p>
            <p className="privacy-intro">
              We may use personally identifiable information (such as your name and e-mail address) subject to the conditions specified under this privacy policy. Like you, we strongly oppose spam and therefore will not sell, lease, or rent your e-mail address to any third party.
            </p>
            <p className="privacy-intro">
              It is expected to clarify how we collect, store, and use your Personal Information. Kindly make sure that by navigating ubconcept.com and by using its services you are consenting to the provisions enumerated in this Privacy Policy.
            </p>
            <p className="privacy-intro">
              Under your identification, this Privacy Policy outlines how we are going to process your personal information and what happens to personal data provided to us. However, we do update the policies of this page from time to time, therefore you should frequently revisit this page for updates.
            </p>
          </div>

          <div className="reveal" style={{ marginTop: "80px" }}>
            <div className="section-label" style={{ marginBottom: "16px" }}>
              Information We Collect
            </div>

            <div className="privacy-section">
              <h3 className="privacy-subtitle">(1) Personal Information</h3>
              <p className="privacy-text">
                This includes data that can directly relate to you, for example, your name, email address, phone number, and payment information. We capture this information when you communicate with us, subscribe to our newsletter, request a quote, or engage in any transaction with us.
              </p>
            </div>

            <div className="privacy-section" style={{ marginTop: "32px" }}>
              <h3 className="privacy-subtitle">(2) Usage Data</h3>
              <p className="privacy-text">
                We use website analytics to track user behavior, preferences, and other information without necessarily identifying any users. It might include your IP address, browser type and version, the operating system used, the pages visited, the amount of time spent on the website, or other related activities. The outcome of this data is to study its patterns and enhance our services.
              </p>
            </div>

            <div className="privacy-section" style={{ marginTop: "32px" }}>
              <h3 className="privacy-subtitle">(3) Cookies</h3>
              <p className="privacy-text">
                We use cookies and any other related tracking technologies to improve your experience on our website. These help us remember your preferences and usage details to offer personalized content. Cookies may be turned on or off using the browser settings with the understanding that turning off cookies could impact the functionality of our website.
              </p>
            </div>
          </div>

          <div className="reveal" style={{ marginTop: "80px" }}>
            <div className="section-label" style={{ marginBottom: "16px" }}>
              How We Use Your Information
            </div>
            <p className="privacy-text" style={{ marginBottom: "16px" }}>
              We use collected information for the following purposes:
            </p>
            <ul className="privacy-list">
              <li>To deliver and sustain software development services</li>
              <li>To enhance your experience with our website and services and meet your preferences more accurately</li>
              <li>To notify you about any change in service, new products, special offers, or assistance (where required)</li>
              <li>For various transactions such as payment for services provided</li>
              <li>To understand website usage and the trends within visitors for the improvement of the services we offer</li>
              <li>For the security and capability of our Website and service provision</li>
              <li>To meet legal requirements and address any issues arising from the compliance</li>
            </ul>
          </div>

          <div className="reveal" style={{ marginTop: "80px" }}>
            <div className="section-label" style={{ marginBottom: "16px" }}>
              Security
            </div>
            <p className="privacy-text">
              We appreciate the confidentiality of your personal information and do everything to ensure that your data will not be altered or disclosed to a third party. Other strategies involve protection, for example, using encryption, firewalls as well as storage of data securely. However, it should be noted that none of the methods of electronic transmission or storage is foolproof and therefore we cannot completely ensure the security of the information transmitted or stored electronically.
            </p>
          </div>

          <div className="reveal" style={{ marginTop: "80px" }}>
            <div className="section-label" style={{ marginBottom: "16px" }}>
              Retention of Data
            </div>
            <p className="privacy-text">
              The retention period for your personal information may also differ depending on the purpose for which we process your information and the services that you use. However, if we have an account with you that is still active or a continuing business relationship with you, we may maintain it for as long as you require support or until both the contract with us is complete, as well as any legal regulatory law requirements.
            </p>
          </div>

          <div className="reveal" style={{ marginTop: "80px" }}>
            <div className="section-label" style={{ marginBottom: "16px" }}>
              Disclosing Your Information
            </div>
            <p className="privacy-text" style={{ marginBottom: "16px" }}>
              UBConcept may share your information in the following circumstances:
            </p>

            <div className="privacy-section">
              <h3 className="privacy-subtitle">(1) With Service Providers</h3>
              <p className="privacy-text">
                At times, we might provide your data to third-party service providers who work with us for, for example, web hosting, payment, and marketing.
              </p>
            </div>

            <div className="privacy-section" style={{ marginTop: "32px" }}>
              <h3 className="privacy-subtitle">(2) For Legal Compliance</h3>
              <p className="privacy-text">
                We may release your information to abide by the law to enforce policies, investigate fraud, or respond to a legal request.
              </p>
            </div>

            <div className="privacy-section" style={{ marginTop: "32px" }}>
              <h3 className="privacy-subtitle">(3) Business Transfers</h3>
              <p className="privacy-text">
                In the case we merge, acquire, or sell assets or if we are acquired or assets are sold as part of our business, information may be transferred as part of the process. In the event of such a change, we will inform you of such a change and provide you with the chance to request that we erase your information.
              </p>
            </div>
          </div>

          <div className="reveal" style={{ marginTop: "80px" }}>
            <div className="section-label" style={{ marginBottom: "16px" }}>
              Third-Party Links / Websites
            </div>
            <p className="privacy-text">
              The content on our website may include links to third-party websites or services. For information or services provided by third parties, the third parties may gather information independently and their policies may differ from ours. We do not accept any liability for the content, the privacy policies of the third parties, or the access, use, and sharing of information that the third parties may collect and that you may provide to them.
            </p>
          </div>

          <div className="reveal" style={{ marginTop: "80px" }}>
            <div className="section-label" style={{ marginBottom: "16px" }}>
              Changes To Privacy Policy
            </div>
            <p className="privacy-text">
              Any changes to this Privacy Policy may be made by us periodically, depending on changes in our practice or the legislation. And when doing so in the future, we will change the "Effective Date" stated at the top of the page, and notify you where necessary. We would like to advise users to review this Privacy Policy from time to time for changes.
            </p>
          </div>

          <div className="reveal" style={{ marginTop: "80px" }}>
            <div className="section-label" style={{ marginBottom: "16px" }}>
              Contact Us
            </div>
            <p className="privacy-text">
              If you have any concerns or queries regarding our Privacy Policy or how we handle your personal information, please contact us at <a href="mailto:info.ubconcept@gmail.com" className="privacy-link">info.ubconcept@gmail.com</a>
            </p>
          </div>

          <div className="reveal" style={{ marginTop: "80px" }}>
            <div className="section-label" style={{ marginBottom: "16px" }}>
              Consent
            </div>
            <p className="privacy-text">
              By using our website, you hereby agree to our privacy policy and its terms.
            </p>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="container contact-content reveal">
          <div className="section-label green">Connect</div>

          <h2 className="section-title contact-title">Start a project</h2>

          <p className="contact-description">
            Tell us who the product is for, what they need to accomplish and where
            the current process is slowing them down.
          </p>

          <div className="contact-actions">
            <a className="button magnetic" href={MAILTO}>
              <span>Email your brief</span>
              <span className="button-icon">↗</span>
            </a>

            <a className="text-link" href="mailto:info.ubconcept@gmail.com">
              info.ubconcept@gmail.com
            </a>
          </div>
        </div>
      </section>
    </>
  );
}