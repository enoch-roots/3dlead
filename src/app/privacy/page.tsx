import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Sound Blanket",
  description:
    "Privacy Policy for Sound Blanket - how we collect, use, and protect your information.",
};

export default function PrivacyPolicyPage() {
  const lastUpdated = "December 31, 2024";
  const contactEmail = "team@soundblanket.io";

  return (
    <div className="min-h-screen bg-brand-950 pt-24 pb-16 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-brand-300 hover:text-brand-200 transition-colors mb-8"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            Privacy Policy
          </h1>
          <p className="text-brand-300">Last updated: {lastUpdated}</p>
        </div>

        {/* Content */}
        <div className="prose prose-invert prose-brand max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-display font-bold text-white mb-4">
              Introduction
            </h2>
            <p className="text-brand-200 leading-relaxed">
              Sound Blanket (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;)
              respects your privacy and is committed to protecting your personal
              information. This Privacy Policy explains how we collect, use,
              disclose, and safeguard your information when you visit our
              website or sign up for our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold text-white mb-4">
              Information We Collect
            </h2>
            <p className="text-brand-200 leading-relaxed mb-4">
              We may collect the following types of information:
            </p>
            <ul className="list-disc list-inside text-brand-200 space-y-2 ml-4">
              <li>
                <strong className="text-white">Contact Information:</strong>{" "}
                Email address when you sign up for our waitlist or newsletter.
              </li>
              <li>
                <strong className="text-white">Survey Responses:</strong>{" "}
                Information you provide through our product surveys, including
                preferences and feedback.
              </li>
              <li>
                <strong className="text-white">Usage Data:</strong> Information
                about how you interact with our website, including pages
                visited, time spent, and actions taken.
              </li>
              <li>
                <strong className="text-white">Device Information:</strong>{" "}
                Browser type, operating system, and device identifiers.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold text-white mb-4">
              How We Use Your Information
            </h2>
            <p className="text-brand-200 leading-relaxed mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc list-inside text-brand-200 space-y-2 ml-4">
              <li>
                Communicate with you about our products, services, and updates
              </li>
              <li>Process and fulfill your requests</li>
              <li>Improve our website and product offerings</li>
              <li>Analyze usage patterns and optimize user experience</li>
              <li>Send marketing communications (with your consent)</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold text-white mb-4">
              Cookies and Tracking Technologies
            </h2>
            <p className="text-brand-200 leading-relaxed mb-4">
              We use cookies and similar tracking technologies to collect usage
              data and improve your experience. These include:
            </p>
            <ul className="list-disc list-inside text-brand-200 space-y-2 ml-4">
              <li>
                <strong className="text-white">Essential Cookies:</strong>{" "}
                Required for the website to function properly.
              </li>
              <li>
                <strong className="text-white">Analytics Cookies:</strong> Help
                us understand how visitors interact with our website.
              </li>
              <li>
                <strong className="text-white">Advertising Cookies:</strong>{" "}
                Used to deliver relevant advertisements and track ad campaign
                performance. We use Meta (Facebook) Pixel to measure the
                effectiveness of our advertising and to show you relevant ads.
              </li>
            </ul>
            <p className="text-brand-200 leading-relaxed mt-4">
              You can control cookies through your browser settings. Note that
              disabling cookies may affect website functionality.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold text-white mb-4">
              Third-Party Services
            </h2>
            <p className="text-brand-200 leading-relaxed mb-4">
              We may share your information with trusted third-party service
              providers who assist us in operating our website and conducting
              our business, including:
            </p>
            <ul className="list-disc list-inside text-brand-200 space-y-2 ml-4">
              <li>
                <strong className="text-white">Meta (Facebook):</strong> For
                advertising and analytics purposes. See{" "}
                <a
                  href="https://www.facebook.com/privacy/policy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-300 hover:text-brand-200 underline"
                >
                  Meta&apos;s Privacy Policy
                </a>
                .
              </li>
              <li>
                <strong className="text-white">
                  Email Marketing Services:
                </strong>{" "}
                To send you updates and communications you&apos;ve opted into.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold text-white mb-4">
              Data Security
            </h2>
            <p className="text-brand-200 leading-relaxed">
              We implement appropriate technical and organizational measures to
              protect your personal information against unauthorized access,
              alteration, disclosure, or destruction. However, no method of
              transmission over the Internet is 100% secure, and we cannot
              guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold text-white mb-4">
              Your Rights
            </h2>
            <p className="text-brand-200 leading-relaxed mb-4">
              Depending on your location, you may have certain rights regarding
              your personal information, including:
            </p>
            <ul className="list-disc list-inside text-brand-200 space-y-2 ml-4">
              <li>Access to your personal information</li>
              <li>Correction of inaccurate data</li>
              <li>Deletion of your personal information</li>
              <li>Opt-out of marketing communications</li>
              <li>Data portability</li>
            </ul>
            <p className="text-brand-200 leading-relaxed mt-4">
              To exercise these rights, please contact us at{" "}
              <a
                href={`mailto:${contactEmail}`}
                className="text-brand-300 hover:text-brand-200 underline"
              >
                {contactEmail}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold text-white mb-4">
              California Residents
            </h2>
            <p className="text-brand-200 leading-relaxed">
              If you are a California resident, you have specific rights under
              the California Consumer Privacy Act (CCPA). You may request
              disclosure of the categories and specific pieces of personal
              information we have collected, request deletion of your personal
              information, and opt-out of the sale of your personal information.
              We do not sell personal information. To make a request, contact us
              at{" "}
              <a
                href={`mailto:${contactEmail}`}
                className="text-brand-300 hover:text-brand-200 underline"
              >
                {contactEmail}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold text-white mb-4">
              Children&apos;s Privacy
            </h2>
            <p className="text-brand-200 leading-relaxed">
              Our website is not intended for children under 13 years of age. We
              do not knowingly collect personal information from children under
              13. If you believe we have collected information from a child
              under 13, please contact us immediately.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold text-white mb-4">
              Changes to This Policy
            </h2>
            <p className="text-brand-200 leading-relaxed">
              We may update this Privacy Policy from time to time. We will
              notify you of any changes by posting the new Privacy Policy on
              this page and updating the &quot;Last updated&quot; date. We
              encourage you to review this Privacy Policy periodically.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold text-white mb-4">
              Contact Us
            </h2>
            <p className="text-brand-200 leading-relaxed">
              If you have any questions about this Privacy Policy or our privacy
              practices, please contact us at:{" "}
              <a
                href={`mailto:${contactEmail}`}
                className="text-brand-300 hover:text-brand-200 underline"
              >
                {contactEmail}
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
