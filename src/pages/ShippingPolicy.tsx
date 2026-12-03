import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function ShippingPolicy() {
  return (
    <div className="min-h-screen py-20 bg-bg">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto bg-surface p-8 rounded-lg shadow-md"
        >
          <h1 className="text-5xl font-bold text-text mb-4">Shipping &amp; Delivery Policy</h1>
          <p className="text-muted mb-8">Last updated: 2 December 2026</p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-text mb-4">1. Overview</h2>
              <p className="text-muted leading-relaxed">
                EuProximaX Innovation Services provides professional services. Most of our work,
                including patent searches, drafting, filing and design work, is delivered
                electronically, and nothing is physically shipped. This policy explains how and
                when you receive what you have paid for. We serve clients in India and
                internationally.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-text mb-4">2. Electronic Delivery</h2>
              <p className="text-muted leading-relaxed">
                Reports, drafts, design files, filing receipts and official correspondence are
                delivered by email and through our secure client portal, using the email address
                registered with us. A deliverable counts as delivered once it is emailed to you or
                uploaded to your portal account. If you have not received something you expect,
                check your spam folder and then contact us.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-text mb-4">3. Timelines</h2>
              <p className="text-muted leading-relaxed">
                Work on each stage begins after we receive the payment for that stage. The
                estimated timeline for your engagement is stated in your quote. If we expect a
                delay, we will tell you in advance. Processing times at patent and design offices
                are set by those offices and are outside our control.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-text mb-4">4. Physical Deliverables</h2>
              <p className="text-muted leading-relaxed">
                Some services, such as prototyping and packaging design, may involve physical items
                such as prototypes or samples. For these:
              </p>
              <ul className="list-disc pl-6 space-y-3 text-muted leading-relaxed mt-4">
                <li>We ship by courier to the address you provide.</li>
                <li>Shipping cost and estimated delivery time are stated in your quote.</li>
                <li>We share tracking details when the item is dispatched.</li>
                <li>
                  For shipments outside India, customs duties and import taxes are payable by the
                  recipient unless we have agreed otherwise in writing.
                </li>
                <li>
                  If an item arrives damaged, tell us within 7 days of delivery, with photos, so we
                  can arrange a repair or replacement.
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-text mb-4">5. Contact Us</h2>
              <p className="text-muted leading-relaxed">
                For questions about delivery, email{' '}
                <a href="mailto:contact@euproximax.com" className="text-primary hover:underline">
                  contact@euproximax.com
                </a>{' '}
                or call <a href="tel:+919270536828" className="text-primary hover:underline">+91 9270536828</a>.
                See also our{' '}
                <Link to="/refund-policy" className="text-primary hover:underline">
                  Cancellation &amp; Refund Policy
                </Link>
                .
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
