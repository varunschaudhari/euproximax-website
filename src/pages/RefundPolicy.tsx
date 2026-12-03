import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function RefundPolicy() {
  return (
    <div className="min-h-screen py-20 bg-bg">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto bg-surface p-8 rounded-lg shadow-md"
        >
          <h1 className="text-5xl font-bold text-text mb-4">Cancellation &amp; Refund Policy</h1>
          <p className="text-muted mb-8">Last updated: 2 December 2026</p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-text mb-4">1. Scope</h2>
              <p className="text-muted leading-relaxed">
                This policy applies to all services provided by EuProximaX Innovation Services,
                including patent searches, patent drafting and filing, industrial design, product
                design, prototyping and related services, whether you pay through our website, our
                client portal or by bank transfer.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-text mb-4">2. How We Bill</h2>
              <p className="text-muted leading-relaxed">
                Our work is divided into stages, and each stage is invoiced separately. We begin
                work on a stage only after we receive the payment for that stage. An invoice may
                include our professional fees, government or official fees, and third-party costs.
                Each is shown separately.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-text mb-4">3. Cancelling a Service</h2>
              <p className="text-muted leading-relaxed">
                You may cancel a service at any time by emailing{' '}
                <a href="mailto:contact@euproximax.com" className="text-primary hover:underline">
                  contact@euproximax.com
                </a>{' '}
                with your invoice number or case reference. Your cancellation takes effect when we
                confirm it in writing. We stop all work on your matter from that point.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-text mb-4">4. What Is Refundable</h2>
              <ul className="list-disc pl-6 space-y-3 text-muted leading-relaxed">
                <li>
                  <strong className="text-text">Before work on a stage has started:</strong> full
                  refund of the professional fees paid for that stage.
                </li>
                <li>
                  <strong className="text-text">After work has started but before delivery:</strong>{' '}
                  refund of the professional fees for the work not yet done. We will share a
                  breakdown of the work completed.
                </li>
                <li>
                  <strong className="text-text">After the stage is delivered</strong> (for example,
                  a search report is sent, a draft is shared or an application is filed): the
                  professional fees for that stage are not refundable.
                </li>
                <li>
                  <strong className="text-text">Government and official fees</strong> (such as
                  patent office, design office or PCT fees): refunded in full if we have not yet paid
                  them to the office. Once paid, they cannot be refunded because the offices do not
                  return them.
                </li>
                <li>
                  <strong className="text-text">Third-party costs</strong> already incurred on your
                  behalf (such as materials, fabrication, courier or foreign associate fees) are not
                  refundable.
                </li>
                <li>
                  <strong className="text-text">Duplicate or excess payments</strong> are refunded
                  in full.
                </li>
              </ul>
              <p className="text-muted leading-relaxed mt-4">
                Any GST charged on a refundable amount is refunded along with it. Our initial
                consultation is free, so there is nothing to refund.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-text mb-4">5. How Refunds Are Paid</h2>
              <p className="text-muted leading-relaxed">
                Refunds go back to the original payment method: the same card, UPI account or bank
                account you paid from. If you paid by bank transfer, we refund to the account the
                payment came from. We initiate approved refunds within 7 working days. Your bank
                usually credits the amount within a further 5 to 10 working days.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-text mb-4">6. International Payments</h2>
              <p className="text-muted leading-relaxed">
                Payments are charged in Indian Rupees (INR), and refunds are made in INR for the
                amount we received. If you paid with a card or account in another currency, the
                amount credited to you may differ from what you paid because of exchange-rate
                changes and your bank&apos;s charges, which we do not control.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-text mb-4">7. Contact Us</h2>
              <p className="text-muted leading-relaxed">
                For cancellations, refund requests or questions about this policy, email{' '}
                <a href="mailto:contact@euproximax.com" className="text-primary hover:underline">
                  contact@euproximax.com
                </a>{' '}
                or call <a href="tel:+919270536828" className="text-primary hover:underline">+91 9270536828</a>.
                See also our{' '}
                <Link to="/shipping-policy" className="text-primary hover:underline">
                  Shipping &amp; Delivery Policy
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
