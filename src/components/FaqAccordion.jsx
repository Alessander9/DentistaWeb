import { useState } from 'react'
import { Plus } from 'lucide-react'

export default function FaqAccordion({ faqs, defaultOpen = 0 }) {
  const [openIndex, setOpenIndex] = useState(defaultOpen)

  return (
    <div className="faq-list">
      {faqs.map((faq, i) => {
        const isOpen = openIndex === i
        return (
          <div key={faq.question} className={`faq-item ${isOpen ? 'open' : ''}`}>
            <button
              className="faq-question"
              onClick={() => setOpenIndex(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${i}`}
            >
              <span>{faq.question}</span>
              <Plus size={20} className="faq-plus" aria-hidden="true" />
            </button>
            <div className="faq-answer" id={`faq-panel-${i}`} role="region">
              <div>
                <p>{faq.answer}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
