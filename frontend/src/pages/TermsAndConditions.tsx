import React from 'react';
import {
  Milk,
  FileCheck,
  ShieldCheck,
  Users,
  Store,
  CreditCard,
  AlertTriangle,
  Smartphone,
  Copyright,
  Server,
  Scale,
  Mail,
  Clock,
  Globe,
  FileText,
  Ban,
} from 'lucide-react';

const EFFECTIVE_DATE = 'December 20, 2026';
const SUPPORT_EMAIL = 'support@milkandmore.in';
const APP_URL = 'https://app.sadhnakunj.in';

export const TermsAndConditions: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-[#6B1724] text-white border-b border-[#54121c] shadow-md">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-amber-200 shrink-0">
              <Milk className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-white text-sm sm:text-base leading-tight tracking-tight">
                Milk &amp; More
              </h1>
              <p className="text-[11px] text-maroon-200/90">
                Dairy Home-Delivery Management System
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/10 text-white px-3 py-1.5 rounded-lg border border-white/20">
            <FileCheck className="w-3.5 h-3.5 text-amber-200" />
            <span>Terms &amp; Conditions</span>
          </span>
        </div>
      </header>

      {/* Main Terms Document */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
        {/* Hero Card */}
        <section className="bg-white rounded-3xl border border-slate-200 shadow-xs p-6 sm:p-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold">
            <FileCheck className="w-4 h-4 text-amber-700" />
            Official Terms &amp; Conditions
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Terms and Conditions for Milk &amp; More
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              These Terms and Conditions (&ldquo;Terms&rdquo;) govern your access to and use of the{' '}
              <strong>Milk &amp; More</strong> mobile application and web platform available at{' '}
              <a
                href={APP_URL}
                className="font-semibold text-[#6B1724] underline hover:text-maroon-900"
              >
                app.sadhnakunj.in
              </a>{' '}
              (collectively, the &ldquo;Service&rdquo;). By downloading, installing, registering for, or using the Service, you agree to be bound by these Terms.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-slate-100 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              Last Updated: <strong className="text-slate-700">{EFFECTIVE_DATE}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Globe className="w-3.5 h-3.5 text-slate-400" />
              Applies to: <strong className="text-slate-700">Milk &amp; More Android App &amp; Web App</strong>
            </span>
          </div>
        </section>

        {/* Quick Summary Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-1.5">
            <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
              <Store className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-xs text-slate-900">Operations Software</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Milk &amp; More provides delivery tracking, QR billing, and accounting software; each dairy operates independently.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-1.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-xs text-slate-900">Your Data Remains Yours</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Dairy businesses retain full ownership of their customer, delivery, and financial records and can export CSVs anytime.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-1.5">
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <Scale className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-xs text-slate-900">Fair &amp; Safe Usage</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Use role permissions responsibly, follow traffic laws during GPS routes, and respect customer privacy.
            </p>
          </div>
        </section>

        {/* Terms Body */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-6 sm:p-8 space-y-8 text-sm leading-relaxed text-slate-700">
          {/* Section 1 */}
          <section id="acceptance" className="space-y-3">
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#6B1724] shrink-0" />
              1. Acceptance of Terms &amp; Eligibility
            </h3>
            <p>
              By accessing or using Milk &amp; More, you confirm that you have read, understood, and agree to be legally bound by these Terms and our{' '}
              <a
                href="/privacy-policy"
                className="font-semibold text-[#6B1724] underline hover:text-maroon-900"
              >
                Privacy Policy
              </a>
              . If you do not agree to these Terms, you must not access or use the Service.
            </p>
            <ul className="space-y-2 list-disc pl-5">
              <li>You must be at least <strong>18 years of age</strong> and legally capable of entering into a binding agreement under applicable law.</li>
              <li>If you register or use the Service on behalf of a dairy farm, cooperative, or business entity, you represent that you have authority to bind that entity to these Terms.</li>
            </ul>
          </section>

          {/* Section 2 */}
          <section id="service-description" className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Store className="w-5 h-5 text-[#6B1724] shrink-0" />
              2. Description of the Service
            </h3>
            <p>
              Milk &amp; More is a multi-tenant software platform built to help dairy farms and home-delivery operators manage day-to-day operations, including:
            </p>
            <ul className="space-y-2 list-disc pl-5">
              <li>Pre-printed doorstep QR code generation, customer linking, and in-app camera QR scanning for delivery confirmation.</li>
              <li>Daily shift scheduling (Morning, Evening, or Both), duplicate-delivery safeguards, and inactive-customer delivery warnings.</li>
              <li>Optional foreground GPS route tracking, map display, and audible proximity alerts for delivery staff.</li>
              <li>Customer directory management, custom product rate overrides, printable A4 bills/statements, and OTP-verified customer self-service portals.</li>
              <li>Raw milk supplier procurement, live inventory tracking, multi-account liquid balance tracking (Cash, UPI, Bank), operating expenses, Profit &amp; Loss reports, Balance Sheets, and CSV exports.</li>
            </ul>
            <p className="text-xs text-slate-500">
              Milk &amp; More provides management software only. We do not produce, inspect, supply, deliver, or sell milk or dairy products, and we are not a party to transactions between dairy businesses, delivery staff, suppliers, or household customers.
            </p>
          </section>

          {/* Section 3 */}
          <section id="accounts-and-roles" className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-[#6B1724] shrink-0" />
              3. User Accounts, Roles &amp; Security
            </h3>
            <ul className="space-y-2 list-disc pl-5">
              <li>
                <strong>Accurate Information:</strong> You agree to provide accurate, current, and complete registration and dairy business details and to keep them updated.
              </li>
              <li>
                <strong>Role-Based Access Control:</strong> Dairy business owners may invite and manage team members under roles (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">OWNER</code>, <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">ADMIN</code>, <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">STAFF</code>, <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">MILKMAN</code>). The business owner is solely responsible for all activity occurring under their tenant workspace and for promptly revoking access when staff leave.
              </li>
              <li>
                <strong>Credential Confidentiality:</strong> You are responsible for maintaining the confidentiality of your password, authentication sessions, and customer portal QR/OTP credentials. Notify us immediately at{' '}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-[#6B1724] underline">
                  {SUPPORT_EMAIL}
                </a>{' '}
                if you suspect unauthorized account access.
              </li>
            </ul>
          </section>

          {/* Section 4 */}
          <section id="dairy-and-customer-responsibilities" className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#6B1724] shrink-0" />
              4. Dairy Business &amp; Household Customer Responsibilities
            </h3>
            <ul className="space-y-2 list-disc pl-5">
              <li>
                <strong>Independent Dairy Operations:</strong> Each dairy business using Milk &amp; More is solely responsible for dairy product quality, hygiene, regulatory and food safety compliance (including FSSAI or local municipal licenses), accurate pricing, GST/tax compliance, and timely physical deliveries.
              </li>
              <li>
                <strong>Customer Data Authorization:</strong> Dairy businesses represent and warrant that they have lawful authority and necessary customer consent to enter household customer names, phone numbers, addresses, and doorstep coordinates into the Service.
              </li>
              <li>
                <strong>Customer Self-Service Portal:</strong> Household customers accessing their personal delivery ledger or statement via a doorstep QR code and OTP verification acknowledge that their local dairy provider controls and maintains those delivery and billing records. Any dispute regarding milk quantity, missed drops, quality, or charges must be resolved directly with the dairy provider.
              </li>
            </ul>
          </section>

          {/* Section 5 */}
          <section id="payments-and-billing" className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-[#6B1724] shrink-0" />
              5. Billing Records, UPI Display &amp; Financial Disclaimers
            </h3>
            <ul className="space-y-2 list-disc pl-5">
              <li>
                <strong>Record-Keeping Only:</strong> Milk &amp; More acts strictly as a digital ledger and billing statement generator. We do <strong>not</strong> process, hold, clear, or settle payments between customers, dairy businesses, or suppliers.
              </li>
              <li>
                <strong>Third-Party UPI &amp; Bank Transfers:</strong> If a dairy business adds its UPI ID to printed bills or customer statements, payments made by customers go directly to the dairy business&rsquo;s designated bank/UPI account outside Milk &amp; More. We are not responsible for failed, misdirected, or disputed payments.
              </li>
              <li>
                <strong>Accounting Verification:</strong> Financial summaries (including Profit &amp; Loss, Balance Sheet, and GST fields) depend entirely on the accuracy of entries recorded by your team. They do not constitute legal, tax, or chartered accounting advice; consult a qualified professional before statutory filings.
              </li>
            </ul>
          </section>

          {/* Section 6 */}
          <section id="acceptable-use" className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Ban className="w-5 h-5 text-[#6B1724] shrink-0" />
              6. Acceptable Use &amp; Prohibited Conduct
            </h3>
            <p>You agree not to misuse the Service. Specifically, you must not:</p>
            <ul className="space-y-2 list-disc pl-5">
              <li>Use the Service for any unlawful, fraudulent, or unauthorized commercial purpose.</li>
              <li>Attempt to bypass authentication, role restrictions, tenant isolation, rate limits, or OTP verification mechanisms.</li>
              <li>Scan, tamper with, duplicate, or misuse another customer&rsquo;s or business&rsquo;s doorstep QR codes without authorization.</li>
              <li>Reverse engineer, decompile, scrape, overload, or introduce viruses, malware, or automated abuse scripts against the app or API servers.</li>
              <li>Harvest, sell, or spam household customer phone numbers or personal data stored in the platform.</li>
            </ul>
          </section>

          {/* Section 7 */}
          <section id="device-permissions" className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-[#6B1724] shrink-0" />
              7. Device Permissions, GPS Safety &amp; Third-Party Services
            </h3>
            <p>
              Certain features rely on optional device permissions—including <strong>Camera</strong> (Door QR Scanner), foreground <strong>Location/GPS</strong> (Delivery Route Mode and proximity alerts), and optional <strong>Microphone</strong> (Voice Assistant)—as well as third-party map tiles from OpenStreetMap and native speech services.
            </p>
            <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-1.5 text-xs text-slate-700">
              <p className="font-bold text-amber-900 text-sm">Road &amp; Delivery Route Safety Notice</p>
              <p>
                GPS positioning, OpenStreetMap routing views, and proximity chimes are provided solely as convenience aids and may experience inaccuracies due to signal conditions. Delivery personnel must always obey local traffic laws, remain attentive to road conditions, and <strong>never interact with the screen while driving or riding a vehicle</strong>.
              </p>
            </div>
          </section>

          {/* Section 8 */}
          <section id="intellectual-property" className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Copyright className="w-5 h-5 text-[#6B1724] shrink-0" />
              8. Intellectual Property &amp; Data Ownership
            </h3>
            <ul className="space-y-2 list-disc pl-5">
              <li>
                <strong>Our Platform Rights:</strong> All software code, user interface designs, graphics, trademarks, logos, and documentation comprising Milk &amp; More are owned by or licensed to us and protected by applicable intellectual property laws. We grant you a limited, non-exclusive, non-transferable, revocable license to use the Service in accordance with these Terms.
              </li>
              <li>
                <strong>Your Business Data:</strong> Dairy businesses retain full ownership of all customer, delivery, supplier, inventory, and financial records they enter into Milk &amp; More. You grant us a limited license solely to store, process, back up, and display your data as required to deliver and secure the Service.
              </li>
            </ul>
          </section>

          {/* Section 9 */}
          <section id="availability-termination" className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Server className="w-5 h-5 text-[#6B1724] shrink-0" />
              9. Service Availability, Suspension &amp; Termination
            </h3>
            <ul className="space-y-2 list-disc pl-5">
              <li>
                <strong>Availability &amp; Updates:</strong> We strive to keep Milk &amp; More reliable and available, but we do not guarantee uninterrupted, error-free, or completely outage-free operation. We may deploy updates, maintenance windows, or feature improvements at any time.
              </li>
              <li>
                <strong>Suspension or Termination:</strong> We reserve the right to suspend or terminate accounts that violate these Terms, pose a security risk, or engage in abusive or fraudulent activity.
              </li>
              <li>
                <strong>Voluntary Closure &amp; Data Export:</strong> Business owners may export their records in CSV format at any time and may request permanent account and data deletion by emailing{' '}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-[#6B1724] underline">
                  {SUPPORT_EMAIL}
                </a>{' '}
                as detailed in our{' '}
                <a href="/privacy-policy" className="font-semibold text-[#6B1724] underline">
                  Privacy Policy
                </a>
                .
              </li>
            </ul>
          </section>

          {/* Section 10 */}
          <section id="disclaimers-liability" className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-[#6B1724] shrink-0" />
              10. Disclaimers &amp; Limitation of Liability
            </h3>
            <p>
              To the fullest extent permitted by applicable law, Milk &amp; More is provided on an{' '}
              <strong>&ldquo;AS IS&rdquo;</strong> and <strong>&ldquo;AS AVAILABLE&rdquo;</strong> basis without warranties of any kind, whether express, implied, or statutory, including implied warranties of merchantability, fitness for a particular purpose, or non-infringement.
            </p>
            <p>
              To the maximum extent permitted by law, Milk &amp; More and its developers, affiliates, and licensors shall not be liable for any indirect, incidental, special, consequential, or punitive damages—including loss of profits, lost or spoiled dairy inventory, missed deliveries, customer billing disputes, or data loss caused by user error, device failure, or third-party network outages—arising out of or related to your use of the Service.
            </p>
          </section>

          {/* Section 11 */}
          <section id="indemnification" className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-lg font-extrabold text-slate-900">11. Indemnification</h3>
            <p>
              You agree to defend, indemnify, and hold harmless Milk &amp; More and its operators from and against any claims, liabilities, damages, losses, or reasonable legal expenses arising out of or relating to: (a) your misuse of the Service; (b) your violation of these Terms or applicable law; (c) any dispute between a dairy business and its customers, staff, or suppliers; or (d) any dairy product quality, delivery, or tax compliance issue.
            </p>
          </section>

          {/* Section 12 */}
          <section id="governing-law" className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Scale className="w-5 h-5 text-[#6B1724] shrink-0" />
              12. Governing Law &amp; Dispute Resolution
            </h3>
            <p>
              These Terms are governed by and construed in accordance with the laws of <strong>India</strong>, without regard to conflict-of-law principles. Before initiating formal legal proceedings, you agree to contact us at{' '}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-[#6B1724] underline">
                {SUPPORT_EMAIL}
              </a>{' '}
              to attempt to resolve any concern informally in good faith. Subject to applicable consumer protection laws, courts of competent jurisdiction in India shall have jurisdiction over disputes arising under these Terms.
            </p>
          </section>

          {/* Section 13 */}
          <section id="changes" className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-lg font-extrabold text-slate-900">13. Changes to These Terms</h3>
            <p>
              We may revise these Terms from time to time to reflect app enhancements, operational updates, or legal requirements. When we update these Terms, we will revise the &ldquo;Last Updated&rdquo; date at the top of this page. Your continued use of Milk &amp; More after revised Terms become effective constitutes your acceptance of the updated Terms.
            </p>
          </section>

          {/* Section 14 */}
          <section id="contact" className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Mail className="w-5 h-5 text-[#6B1724] shrink-0" />
              14. Contact Us
            </h3>
            <p>
              If you have any questions about these Terms and Conditions, account permissions, or legal inquiries regarding Milk &amp; More, please contact us:
            </p>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
              <p className="font-bold text-slate-900 text-sm">Milk &amp; More Legal &amp; Support Team</p>
              <p>
                <strong>Email:</strong>{' '}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="text-[#6B1724] font-semibold underline hover:text-maroon-900"
                >
                  {SUPPORT_EMAIL}
                </a>
              </p>
              <p>
                <strong>Website:</strong>{' '}
                <a
                  href={APP_URL}
                  className="text-[#6B1724] font-semibold underline hover:text-maroon-900"
                >
                  {APP_URL}
                </a>
              </p>
              <p>
                <strong>Application:</strong> Milk &amp; More — Dairy Home-Delivery Management System
              </p>
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="text-center text-xs text-slate-400 pb-6 space-y-1.5">
          <p className="space-x-3">
            <a href="/privacy-policy" className="text-slate-500 hover:text-slate-800 underline font-medium">
              Privacy Policy
            </a>
            <span>&bull;</span>
            <a href="/terms-and-conditions" className="text-slate-500 hover:text-slate-800 underline font-medium">
              Terms &amp; Conditions
            </a>
          </p>
          <p>&copy; {new Date().getFullYear()} Milk &amp; More. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
};
