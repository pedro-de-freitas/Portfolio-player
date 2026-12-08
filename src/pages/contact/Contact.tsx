
import ContactHeader from '../../components/contact/ContactHeader'
import ContactMethods from '../../components/contact/ContactMtethods'
import ContactCTA from '../../components/contact/ContactCTA'

export default function Contact() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080808]">
      <ContactHeader />

      <div className="relative">
        <ContactMethods />
        <ContactCTA />
      </div>
    </main>
  )
}
