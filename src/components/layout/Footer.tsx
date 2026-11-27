import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { contactDetails } from '../../data/contact'

const productCategories = ['Sublingual Sprays', 'Cereal & Meal Replacement', 'Zingo', 'Flies And Mosquito Patches', 'Baby & Toddler Food Products']

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-shell">
        <div className="footer-branding">
          <p className="wordmark wordmark--footer">• NATURE&apos;S NURTURE<sup>®</sup></p>
          <p className="footer-copy">
            Nature&apos;s Nurture is a science-led wellness platform for family health, nutrition and trusted everyday essentials.
          </p>
          <div className="trust-row">
            <span>SAHPRA aligned</span>
            <span>GMP certified</span>
            <span>Pan-Africa</span>
          </div>
        </div>

        <div className="footer-column">
          <h4>Product categories</h4>
          <ul>
            {productCategories.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="footer-column">
          <h4>Company &amp; trade</h4>
          <ul>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/certifications">Quality Standards</Link></li>
            <li><Link to="/retailers">Retailers</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><a href="https://rainmakerfmcg.co.za/" target="_blank" rel="noopener noreferrer">Rainmaker FMCG (Parent Company)</a></li>
          </ul>
        </div>

        <div className="footer-column footer-column--contact">
          <h4>Head office contact</h4>
          <ul>
            <li><MapPin size={15} /> {contactDetails.address}</li>
            <li><Phone size={15} /><a href={`tel:${contactDetails.phoneInternational}`}>{contactDetails.phone}</a></li>
            <li><Mail size={15} /><a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a></li>
            <li><MessageCircle size={15} aria-hidden="true" /><div className="footer-whatsapp"><span>WhatsApp</span>{contactDetails.whatsapp.map((number) => <a key={number} href={`https://wa.me/${number.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer">{number}</a>)}</div></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <div className="footer-bottom__left">
          <span>© 2026 Nature&apos;s Nurture</span>
          <Link to="/certifications">Compliance</Link>
        </div>
        <Link to="/contact" className="inline-link inline-link--light">
          Get in touch <ArrowUpRight size={16} />
        </Link>
      </div>
    </footer>
  )
}
