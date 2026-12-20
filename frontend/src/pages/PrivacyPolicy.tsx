import React from 'react';
import {
  Milk,
  ShieldCheck,
  Camera,
  MapPin,
  Mic,
  Database,
  Lock,
  Share2,
  Trash2,
  Mail,
  Clock,
  Users,
  FileText,
  CheckCircle2,
  Globe,
} from 'lucide-react';

const EFFECTIVE_DATE = 'December 20, 2026';
const SUPPORT_EMAIL = 'support@milkandmore.in';

export const PrivacyPolicy: React.FC = () => {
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
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
            <span>Privacy Policy</span>
          </span>
        </div>
      </header>

      {/* Main Policy Document */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
        {/* Hero Card */}
        <section className="bg-white rounded-3xl border border-slate-200 shadow-xs p-6 sm:p-8 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Official Privacy Policy
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Privacy Policy for Milk &amp; More
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              This Privacy Policy explains how <strong>Milk &amp; More</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) collects, uses, stores, and protects information when dairy farm owners, administrators, delivery staff (milkmen), and household customers use the Milk &amp; More mobile application and web platform (collectively, the &ldquo;Service&rdquo;).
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
              <Lock className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-xs text-slate-900">No Data Selling or Ads</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              We never sell, rent, or trade your business or customer data to third-party advertisers or data brokers.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-1.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Database className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-xs text-slate-900">Strict Tenant Isolation</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Each dairy business&rsquo;s records are cryptographically scoped and isolated from all other businesses.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-1.5">
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <Trash2 className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-xs text-slate-900">Full Control &amp; Deletion</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Export your records anytime in CSV format or request complete account and data deletion.
            </p>
          </div>
        </section>

        {/* Policy Body */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-6 sm:p-8 space-y-8 text-sm leading-relaxed text-slate-700">
          {/* Section 1 */}
          <section id="information-we-collect" className="space-y-3">
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#6B1724] shrink-0" />
              1. Information We Collect
            </h3>
            <p>
              We collect only the information necessary to operate dairy home-delivery logistics, doorstep QR verification, billing, and business accounting:
            </p>
            <ul className="space-y-2.5 list-disc pl-5">
              <li>
                <strong>Account &amp; Business Information:</strong> Dairy business name, owner and staff names, email addresses, mobile phone numbers, physical business address, state/region, optional GST/tax number, optional business UPI ID (displayed on printed customer bills), timezone preferences, and securely hashed passwords.
              </li>
              <li>
                <strong>Customer &amp; Delivery Data (Entered by Dairy Businesses):</strong> Household customer names, mobile and alternate phone numbers, delivery addresses (locality, city, state, pincode), optional doorstep geographic coordinates (latitude and longitude), assigned doorstep QR code identifiers, delivery shift schedules, delivered product quantities, and billing/payment records (Cash, UPI, or Bank reference notes).
              </li>
              <li>
                <strong>Customer Portal Verification Data:</strong> When a household customer scans their doorstep QR code to view their personal delivery history and statement, we verify their identity using a temporary one-time passcode (OTP) linked to their registered mobile number and store a short-lived verification token in browser session storage.
              </li>
              <li>
                <strong>Supplier &amp; Accounting Data:</strong> Supplier names, phone numbers, addresses, raw milk purchase entries, stock movements, and categorized operating expenses entered by authorized business owners or administrators.
              </li>
              <li>
                <strong>Security &amp; Audit Metadata:</strong> Role-based access audit logs (recording which authorized user created, modified, or deleted a business record and when) and technical network metadata (such as IP address used for rate limiting and abuse prevention).
              </li>
            </ul>
          </section>

          {/* Section 2 */}
          <section id="device-permissions" className="space-y-4 pt-6 border-t border-slate-100">
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#6B1724] shrink-0" />
              2. Device Permissions &amp; Sensitive Data Usage
            </h3>
            <p>
              Milk &amp; More requests access to certain device features only when you actively use the corresponding feature. You can deny or revoke any permission at any time in your device or browser settings without losing access to manual fallback workflows.
            </p>

            <div className="grid grid-cols-1 gap-3">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0 mt-0.5">
                  <Camera className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-900 text-sm">Camera Permission</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Used exclusively for the in-app <strong>Door QR Scanner</strong> to scan pre-printed QR stickers at customer doorsteps to record deliveries or link QR tags. Video frames are decoded locally on your device in real time; <strong>no photos or videos are recorded, saved, or uploaded</strong> to our servers. Optional camera flashlight/torch control is used only while scanning in low-light conditions.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-900 text-sm">Location (GPS) Permission</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Used only when a delivery agent explicitly taps <strong>Start Delivery Route</strong> to display their live route position on the map and play proximity chime alerts (within 50m, 100m, or 200m) for nearby pending deliveries, or when capturing a customer&rsquo;s doorstep pin. Location updates occur <strong>only while the route screen is active in the foreground</strong> and stop immediately when you end the route or leave the screen. We do not collect background location data when the app is closed.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
                  <Mic className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-900 text-sm">Microphone Permission (Optional)</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Used only when you tap the optional <strong>Voice Assistant</strong> button to navigate the app hands-free using Hindi, Hinglish, or English voice commands. Voice recognition is handled via your device or browser&rsquo;s built-in Speech Recognition engine; Milk &amp; More does <strong>not</strong> record or store voice audio files on its servers. You may type commands instead at any time.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section id="how-we-use" className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#6B1724] shrink-0" />
              3. How We Use Your Information
            </h3>
            <ul className="space-y-2 list-disc pl-5">
              <li>To provide, operate, and maintain dairy delivery tracking, doorstep QR scanning, route mapping, inventory management, customer billing statements, and double-entry accounting reports.</li>
              <li>To authenticate business accounts, enforce role-based access control (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">OWNER</code>, <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">ADMIN</code>, <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">STAFF</code>, <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">MILKMAN</code>), and secure customer self-service portals.</li>
              <li>To prevent duplicate delivery entries (via idempotency checks), detect inactive customer warnings, and maintain accurate financial ledgers.</li>
              <li>To generate printable bills, doorstep QR cards, and CSV data exports requested by business owners.</li>
              <li>To protect the security and integrity of the Service through rate limiting, authentication validation, and immutable audit logs.</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section id="data-sharing" className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Share2 className="w-5 h-5 text-[#6B1724] shrink-0" />
              4. Data Sharing &amp; Third-Party Services
            </h3>
            <p>
              We do <strong>not</strong> sell, rent, or monetize user or customer personal data, and we do not use third-party advertising networks or behavioral tracking SDKs. We share data only with the following categories of service providers and parties as strictly needed to run the Service:
            </p>
            <ul className="space-y-2 list-disc pl-5">
              <li>
                <strong>Within Your Dairy Business:</strong> Data entered into a dairy business account is accessible only to authorized team members invited to that specific business according to their assigned role. Separate dairy businesses cannot view each other&rsquo;s data.
              </li>
              <li>
                <strong>Cloud Hosting &amp; Database Infrastructure Providers:</strong> Our backend servers and MongoDB database infrastructure store and process your application data under industry-standard security safeguards.
              </li>
              <li>
                <strong>Mapping Services (OpenStreetMap &amp; Leaflet):</strong> When using the Delivery Route map, map tiles are fetched from OpenStreetMap tile servers (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">tile.openstreetmap.org</code>), which receive standard HTTP request information (such as your IP address and requested map tile coordinates).
              </li>
              <li>
                <strong>Operating System / Browser Speech Services:</strong> If you voluntarily activate voice commands, audio is processed by your device&rsquo;s native or browser speech-to-text provider (for example, Google Speech Services on Android/Chrome) in accordance with their privacy policy.
              </li>
              <li>
                <strong>Legal &amp; Regulatory Compliance:</strong> We may disclose information if required to do so by applicable law, court order, or lawful government request.
              </li>
            </ul>
          </section>

          {/* Section 5 */}
          <section id="storage-and-security" className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Lock className="w-5 h-5 text-[#6B1724] shrink-0" />
              5. Data Storage, Local Storage &amp; Security
            </h3>
            <p>
              We implement technical and organizational measures designed to protect your information against unauthorized access, alteration, disclosure, or loss:
            </p>
            <ul className="space-y-2 list-disc pl-5">
              <li>All communication between the Milk &amp; More app and our backend servers is encrypted in transit using HTTPS/TLS.</li>
              <li>User passwords are protected with one-way cryptographic hashing (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">bcrypt</code>) and are never stored in plain text.</li>
              <li>Authentication relies on signed JSON Web Tokens (JWT) stored locally on your device (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">localStorage</code> for dairy staff sessions and <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">sessionStorage</code> for temporary customer portal sessions). We do not use third-party advertising cookies.</li>
              <li>API endpoints enforce strict tenant isolation, role-based authorization checks, HTTP security headers, and rate limiting.</li>
            </ul>
          </section>

          {/* Section 6 */}
          <section id="retention-and-deletion" className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Trash2 className="w-5 h-5 text-[#6B1724] shrink-0" />
              6. Data Retention &amp; Account Deletion
            </h3>
            <p>
              We retain business, customer, and accounting records for as long as your account remains active or as necessary to provide the Service, resolve disputes, and comply with applicable financial and tax recordkeeping obligations.
            </p>
            <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200 space-y-2 text-xs text-slate-700">
              <p className="font-bold text-rose-900 text-sm">How to Request Account or Data Deletion</p>
              <p>
                Business owners can export all business records at any time from the <strong>Data Export (CSV)</strong> section inside the app, deactivate customer accounts, or revoke customer portal QR tokens directly.
              </p>
              <p>
                To permanently delete your Milk &amp; More account and all associated personal and business data, please email{' '}
                <a
                  href={`mailto:${SUPPORT_EMAIL}?subject=Account%20and%20Data%20Deletion%20Request%20-%20Milk%20%26%20More`}
                  className="font-bold text-[#6B1724] underline hover:text-maroon-900"
                >
                  {SUPPORT_EMAIL}
                </a>{' '}
                from your registered email address with the subject line <strong>&ldquo;Account Deletion Request&rdquo;</strong> and include your registered dairy business name. We will verify ownership and complete deletion within <strong>30 days</strong>, except for minimal records required to be retained by law.
              </p>
            </div>
          </section>

          {/* Section 7 */}
          <section id="children-privacy" className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-[#6B1724] shrink-0" />
              7. Children&rsquo;s Privacy
            </h3>
            <p>
              Milk &amp; More is a business operations and household delivery management application intended for adults (18 years and older). It is not directed to children under the age of 13 (or the applicable minimum age in your jurisdiction), and we do not knowingly collect personal information from children. If you believe a child has provided personal data to us, please contact us immediately so we can promptly delete it.
            </p>
          </section>

          {/* Section 8 */}
          <section id="your-rights" className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-lg font-extrabold text-slate-900">8. Your Privacy Rights</h3>
            <p>
              Depending on your jurisdiction (including India&rsquo;s Digital Personal Data Protection Act and similar global privacy laws), you have the right to:
            </p>
            <ul className="space-y-1.5 list-disc pl-5">
              <li>Access and review the personal information we hold about you.</li>
              <li>Correct inaccurate or incomplete profile, customer, or business details.</li>
              <li>Export your business records in standard CSV format.</li>
              <li>Withdraw consent for optional device permissions (Camera, Location, Microphone) at any time via device settings.</li>
              <li>Request deletion of your account and associated personal data.</li>
            </ul>
            <p className="text-xs text-slate-500">
              Note for household dairy customers: Your local dairy business controls the delivery and billing records it maintains for you. You may contact your dairy provider directly or reach out to us for assistance with correcting or deleting your customer portal data.
            </p>
          </section>

          {/* Section 9 */}
          <section id="changes" className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-lg font-extrabold text-slate-900">9. Changes to This Privacy Policy</h3>
            <p>
              We may update this Privacy Policy periodically to reflect improvements to the app, new features, or legal requirements. When we make material updates, we will revise the &ldquo;Last Updated&rdquo; date at the top of this page. Continued use of Milk &amp; More after changes take effect signifies your acceptance of the updated policy.
            </p>
          </section>

          {/* Section 10 */}
          <section id="contact" className="space-y-3 pt-6 border-t border-slate-100">
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Mail className="w-5 h-5 text-[#6B1724] shrink-0" />
              10. Contact Us
            </h3>
            <p>
              If you have any questions, privacy concerns, grievance inquiries, or data deletion requests regarding Milk &amp; More, please contact us:
            </p>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
              <p className="font-bold text-slate-900 text-sm">Milk &amp; More Privacy &amp; Support Team</p>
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
