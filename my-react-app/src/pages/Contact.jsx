import ContactForm from '../components/ContactForm.jsx'
import withLogger from '../hoc/withLogger.jsx'

const Contact = () => (
  <section>
    <h1 className="page-title">Guestbook</h1>
    <p className="muted">Leave a note about my site. Nothing is saved - you will just see a confirmation.</p>
    <ContactForm />
  </section>
)

export default withLogger(Contact, 'Contact')
