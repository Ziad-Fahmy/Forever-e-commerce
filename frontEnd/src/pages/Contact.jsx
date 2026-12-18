import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { assets } from '../assets/assets'

const FAQS = [
    {
        question: 'How can I track my order?',
        answer: (
            <>
                Visit the{' '}
                <Link
                    to='/orders'
                    className='font-medium text-gray-900 underline decoration-gray-400 underline-offset-4 transition-colors hover:decoration-gray-900'
                >
                    Orders page
                </Link>{' '}
                to view your order history and check the latest status of each order.
            </>
        ),
    },
    {
        question: 'What is your return and exchange policy?',
        answer: 'We offer a hassle-free 7-day return and exchange policy. If something is not quite right, get in touch and we will help you sort it out.',
    },
    {
        question: 'Which payment methods do you accept?',
        answer: 'We accept Cash on Delivery, Stripe, and Razorpay, so you can choose the option that works best for you.',
    },
    {
        question: 'How long does delivery take?',
        answer: 'Delivery times depend on your location. Send us your city and order details through the form above, and we will share an estimate.',
    },
]

const INITIAL_FORM = {
    name: '',
    email: '',
    subject: '',
    message: '',
}

const sectionPadding = 'px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'
const eyebrowClass = 'text-[11px] font-medium uppercase tracking-[0.24em] text-gray-600'
const labelClass = 'mb-2 block text-[11px] font-medium uppercase tracking-[0.18em] text-gray-600'
const inputClass = 'w-full border border-gray-300 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-gray-900 focus:ring-1 focus:ring-gray-900'
const focusClass = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900'

const ArrowRight = ({ className = '' }) => (
    <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.6' aria-hidden='true' className={className}>
        <path d='M5 12h14M13 6l6 6-6 6' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
)

const MailIcon = ({ className = '' }) => (
    <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' aria-hidden='true' className={className}>
        <rect x='3' y='5' width='18' height='14' strokeLinecap='round' strokeLinejoin='round' />
        <path d='m3.5 7 8.5 6 8.5-6' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
)

const PhoneIcon = ({ className = '' }) => (
    <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' aria-hidden='true' className={className}>
        <path
            d='M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z'
            strokeLinecap='round'
            strokeLinejoin='round'
        />
    </svg>
)

const ClockIcon = ({ className = '' }) => (
    <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5' aria-hidden='true' className={className}>
        <circle cx='12' cy='12' r='9' />
        <path d='M12 7v5l3 2' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
)

const Contact = () => {

    const [formData, setFormData] = useState(INITIAL_FORM);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        toast.success('Thanks for reaching out — we will get back to you soon.');
        setFormData(INITIAL_FORM);
    };

    return (
        <main className='border-t border-gray-200 pt-8 sm:pt-10'>

            {/* Breadcrumb */}
            <nav aria-label='Breadcrumb' className='mb-8 flex flex-wrap items-center gap-2 text-xs text-gray-500 sm:text-sm'>
                <Link to='/' className='transition hover:text-gray-900'>Home</Link>
                <span aria-hidden='true'>/</span>
                <span className='font-medium text-gray-800'>Contact</span>
            </nav>

            {/* Intro */}
            <section aria-labelledby='contact-heading'>
                <div className='grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-14'>
                    <div className='lg:col-span-7' data-aos='fade-right'>
                        <div className='flex items-center gap-3'>
                            <span aria-hidden='true' className='h-px w-8 bg-gray-600' />
                            <p className={eyebrowClass}>Contact Forever</p>
                        </div>
                        <h1
                            id='contact-heading'
                            className='mt-5 prata-regular text-[2.35rem] leading-[1.12] text-gray-900 sm:text-5xl xl:text-[3.4rem]'
                        >
                            We&apos;d love to
                            <span className='block'>hear from you.</span>
                        </h1>
                    </div>

                    <div className='lg:col-span-5' data-aos='fade-left' data-aos-delay='100'>
                        <p className='text-sm leading-7 text-gray-600 sm:text-base'>
                            Whether you have a question about an order, need help choosing the
                            right piece, or simply want to say hello — our team is here to help.
                        </p>
                        <p className='mt-3 text-sm leading-7 text-gray-600 sm:text-base'>
                            Send us a message using the form below and we&apos;ll get back to you
                            as soon as we can.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact details + form */}
            <section
                aria-labelledby='contact-details-heading'
                className={`relative left-1/2 mt-12 w-screen -translate-x-1/2 border-y border-gray-200 bg-[#f7f6f3] py-14 sm:mt-16 sm:py-20 ${sectionPadding}`}
            >
                <div className='grid gap-10 lg:grid-cols-12 lg:gap-14'>

                    {/* Contact details */}
                    <div className='lg:col-span-5' data-aos='fade-right'>
                        <div className='overflow-hidden bg-white'>
                            <img
                                src={assets.contact_img}
                                alt='A tidy workspace with a laptop, a cup of coffee, and a small plant'
                                className='aspect-square w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]'
                            />
                        </div>

                        <p className={`mt-8 ${eyebrowClass}`}>Contact Details</p>
                        <h2
                            id='contact-details-heading'
                            className='mt-3 prata-regular text-2xl leading-tight text-gray-900 sm:text-3xl'
                        >
                            Reach us directly.
                        </h2>

                        <ul className='mt-6 border-t border-gray-300'>
                            <li className='flex items-start gap-4 border-b border-gray-300 py-4 sm:py-5'>
                                <span className='flex h-10 w-10 shrink-0 items-center justify-center border border-gray-300 text-gray-700'>
                                    <MailIcon className='h-5 w-5' />
                                </span>
                                <div>
                                    <p className='text-[10px] font-medium uppercase tracking-[0.2em] text-gray-500'>
                                        Email us
                                    </p>
                                    <a
                                        href='mailto:forever@email.com'
                                        className={`mt-1 inline-block text-sm font-medium text-gray-900 transition-colors hover:text-gray-600 sm:text-base ${focusClass}`}
                                    >
                                        forever@email.com
                                    </a>
                                </div>
                            </li>

                            <li className='flex items-start gap-4 border-b border-gray-300 py-4 sm:py-5'>
                                <span className='flex h-10 w-10 shrink-0 items-center justify-center border border-gray-300 text-gray-700'>
                                    <PhoneIcon className='h-5 w-5' />
                                </span>
                                <div>
                                    <p className='text-[10px] font-medium uppercase tracking-[0.2em] text-gray-500'>
                                        Call us
                                    </p>
                                    <a
                                        href='tel:+201018146104'
                                        className={`mt-1 inline-block text-sm font-medium text-gray-900 transition-colors hover:text-gray-600 sm:text-base ${focusClass}`}
                                    >
                                        +20 101 814 6104
                                    </a>
                                </div>
                            </li>

                            <li className='flex items-start gap-4 border-b border-gray-300 py-4 sm:py-5'>
                                <span className='flex h-10 w-10 shrink-0 items-center justify-center border border-gray-300 text-gray-700'>
                                    <ClockIcon className='h-5 w-5' />
                                </span>
                                <div>
                                    <p className='text-[10px] font-medium uppercase tracking-[0.2em] text-gray-500'>
                                        Support hours
                                    </p>
                                    <p className='mt-1 text-sm font-medium text-gray-900 sm:text-base'>
                                        24/7 online support
                                    </p>
                                    <p className='mt-1 text-xs leading-5 text-gray-600'>
                                        Available around the clock for help with orders and products.
                                    </p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    {/* Message form */}
                    <div
                        id='contact-form'
                        className='scroll-mt-6 bg-white p-6 shadow-[0_18px_50px_-30px_rgba(0,0,0,0.25)] sm:p-8 lg:col-span-7 lg:p-10'
                        data-aos='fade-left'
                        data-aos-delay='100'
                    >
                        <p className={eyebrowClass}>Send a Message</p>
                        <h2 className='mt-3 prata-regular text-2xl leading-tight text-gray-900 sm:text-3xl'>
                            How can we help?
                        </h2>
                        <p className='mt-3 text-sm leading-6 text-gray-600'>
                            Fill in the form and we&apos;ll get back to you as soon as we can.
                        </p>

                        <form onSubmit={handleSubmit} className='mt-7 flex flex-col gap-5'>
                            <div className='grid gap-4 sm:grid-cols-2'>
                                <div>
                                    <label htmlFor='name' className={labelClass}>Full Name</label>
                                    <input
                                        id='name'
                                        name='name'
                                        type='text'
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder='Your name'
                                        autoComplete='name'
                                        required
                                        className={inputClass}
                                    />
                                </div>
                                <div>
                                    <label htmlFor='email' className={labelClass}>Email Address</label>
                                    <input
                                        id='email'
                                        name='email'
                                        type='email'
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder='you@example.com'
                                        autoComplete='email'
                                        required
                                        className={inputClass}
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor='subject' className={labelClass}>Subject</label>
                                <select
                                    id='subject'
                                    name='subject'
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                    className={`${inputClass} ${formData.subject ? 'text-gray-800' : 'text-gray-500'}`}
                                >
                                    <option value='' disabled>Select a topic</option>
                                    <option value='Order Support'>Order Support</option>
                                    <option value='Product Question'>Product Question</option>
                                    <option value='Returns & Exchanges'>Returns &amp; Exchanges</option>
                                    <option value='General Inquiry'>General Inquiry</option>
                                    <option value='Feedback'>Feedback</option>
                                </select>
                            </div>

                            <div>
                                <label htmlFor='message' className={labelClass}>Message</label>
                                <textarea
                                    id='message'
                                    name='message'
                                    rows='5'
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder='Tell us a little about how we can help...'
                                    required
                                    className={`${inputClass} resize-y`}
                                />
                            </div>

                            <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
                                <button
                                    type='submit'
                                    className={`group inline-flex cursor-pointer items-center justify-center gap-3 bg-black px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-gray-800 ${focusClass}`}
                                >
                                    Send Message
                                    <ArrowRight className='h-4 w-4 transition-transform duration-300 group-hover:translate-x-1' />
                                </button>
                                <p className='text-xs leading-5 text-gray-500 sm:max-w-60 sm:text-right'>
                                    We respect your privacy. Your details are only used to respond to
                                    your inquiry.
                                </p>
                            </div>
                        </form>
                    </div>

                </div>
            </section>

            {/* FAQ */}
            <section aria-labelledby='faq-heading' className='py-16 sm:py-20'>
                <div className='grid gap-10 lg:grid-cols-12 lg:gap-14'>

                    <div className='lg:col-span-4' data-aos='fade-right'>
                        <p className={eyebrowClass}>Frequently Asked Questions</p>
                        <h2
                            id='faq-heading'
                            className='mt-4 prata-regular text-3xl leading-tight text-gray-900 sm:text-4xl'
                        >
                            Good to know.
                        </h2>
                        <p className='mt-5 max-w-sm text-sm leading-7 text-gray-600'>
                            Can&apos;t find what you&apos;re looking for?{' '}
                            <a
                                href='#contact-form'
                                className={`font-medium text-gray-900 underline decoration-gray-400 underline-offset-4 transition-colors hover:decoration-gray-900 ${focusClass}`}
                            >
                                Send us a message
                            </a>{' '}
                            and we&apos;ll point you in the right direction.
                        </p>
                    </div>

                    <div className='lg:col-span-8' data-aos='fade-up'>
                        <div className='border-t border-gray-200'>
                            {FAQS.map((faq) => (
                                <details key={faq.question} className='group border-b border-gray-200 py-5'>
                                    <summary className='flex cursor-pointer list-none items-center justify-between gap-6 text-left text-base font-medium text-gray-900 marker:hidden [&::-webkit-details-marker]:hidden sm:text-lg'>
                                        <span>{faq.question}</span>
                                        <span
                                            aria-hidden='true'
                                            className='relative flex h-8 w-8 shrink-0 items-center justify-center border border-gray-300 text-gray-700 transition-colors group-open:border-gray-900 group-open:bg-gray-900 group-open:text-white'
                                        >
                                            <span className='absolute h-px w-3.5 bg-current' />
                                            <span className='absolute h-3.5 w-px bg-current transition-transform duration-200 group-open:scale-y-0' />
                                        </span>
                                    </summary>
                                    <p className='mt-3 max-w-2xl pr-10 text-sm leading-7 text-gray-600'>
                                        {faq.answer}
                                    </p>
                                </details>
                            ))}
                        </div>
                    </div>

                </div>
            </section>

        </main>
    )
}

export default Contact
