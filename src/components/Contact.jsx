import { useRef, useState } from 'react'
import './Contact.css'
import FindMe from './FindMe'
import emailjs from 'emailjs-com'
import { motion } from 'motion/react'

const Contact = () => {
    const form = useRef()
    const [status, setStatus] = useState('')
    const [loading, setLoading] = useState(false)

    const sendEmail = (e) => {
        e.preventDefault()
        setLoading(true)
        setStatus('')

        emailjs.sendForm(
            'service_wnr4xrh',
            'template_jqti0xa',
            form.current,
            'yhTfekKKuZQp8J1SZ'
        )
        .then(() => {
            setStatus('success')
            form.current.reset()
        })
        .catch(() => {
            setStatus('error')
        })
        .finally(() => {
            setLoading(false)
        })
    }

    return (
        <section id="contact" className="contact-wrapper">

            <h1 className="section-heading">
                Get In <span className="name">Touch</span>
            </h1>

            <p className="contact-subtitle">
                Have a project or opportunity in mind?
                Let's build something together.
            </p>

            <div className="contact-details">
                <p>
                    Email:
                    <a href="mailto:natekarvibhas@gmail.com">
                        natekarvibhas@gmail.com
                    </a>
                </p>

                <p>
                    Phone:
                    <a href="tel:+919503250265">
                        +91 9503250265
                    </a>
                </p>
            </div>

            <motion.div
                className="section-container"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >

                <form ref={form} onSubmit={sendEmail}>

                    <input
                        type="text"
                        placeholder="Your Name"
                        name="name"
                        aria-label="Your name"
                        required
                    />

                    <input
                        type="email"
                        placeholder="Your Email"
                        name="email"
                        aria-label="Your email"
                        required
                    />

                    <textarea
                        placeholder="Tell me about your message..."
                        name="message"
                        aria-label="Your message"
                        rows="6"
                        required
                    />

                    <button
                        type="submit"
                        className="send-btn"
                        disabled={loading}
                    >
                        {loading ? 'Sending...' : 'Send Message'}
                        {!loading && <span> →</span>}
                    </button>

                    {status === 'success' && (
                        <p className="form-success">
                            Message sent successfully!
                        </p>
                    )}

                    {status === 'error' && (
                        <p className="form-error">
                            Something went wrong. Please try again.
                        </p>
                    )}

                </form>

            </motion.div>

            <FindMe />

        </section>
    )
}

export default Contact