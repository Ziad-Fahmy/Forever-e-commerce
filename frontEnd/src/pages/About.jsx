import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'
import { ShopContext } from '../context/ShopContext'

const PROMISES = [
    'Timeless design',
    'Everyday comfort',
    'Quality you can feel',
    'Made for everyone',
]

const VALUES = [
    {
        title: 'Curated, not crowded',
        description: 'Every piece earns its place. We choose versatile styles for women, men, and kids instead of chasing every passing trend.',
    },
    {
        title: 'Comfort in every detail',
        description: 'From breathable cottons to easy, flattering fits, our clothing is made to feel as good as it looks — all day long.',
    },
    {
        title: 'Quality that stays',
        description: 'We look for fabrics, finishes, and fits that hold up wash after wash, so your favorites stay in rotation for longer.',
    },
    {
        title: 'Shopping made simple',
        description: 'Clear prices, flexible payment options, and a hassle-free 7-day return policy — from the first click to the final delivery.',
    },
]

const COLLECTION_META = [
    {
        name: 'Women',
        description: 'Everyday essentials and statement layers.',
    },
    {
        name: 'Men',
        description: 'Relaxed fits and modern classics.',
    },
    {
        name: 'Kids',
        description: 'Playful pieces made for everyday adventures.',
    },
]

const ArrowRight = ({ className = '' }) => (
    <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.6' aria-hidden='true' className={className}>
        <path d='M5 12h14M13 6l6 6-6 6' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
)

const ArrowUpRight = ({ className = '' }) => (
    <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.6' aria-hidden='true' className={className}>
        <path d='M7 17 17 7M8 7h9v9' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
)

const ArrowDown = ({ className = '' }) => (
    <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.6' aria-hidden='true' className={className}>
        <path d='M12 5v14M6 13l6 6 6-6' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
)

const sectionPadding = 'px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'
const eyebrowClass = 'text-[11px] font-medium uppercase tracking-[0.24em] text-gray-600'

const About = () => {

    const { products } = useContext(ShopContext);
    const collectionCount = new Set(products.map((item) => item.category)).size;

    const collections = COLLECTION_META.map((collection) => ({
        ...collection,
        image: products.find((item) => item.category === collection.name)?.image?.[0] || assets.about_img,
    }));

    return (
        <main className='border-t border-gray-200 pt-8 sm:pt-10'>

            {/* Breadcrumb */}
            <nav aria-label='Breadcrumb' className='mb-8 flex flex-wrap items-center gap-2 text-xs text-gray-500 sm:text-sm'>
                <Link to='/' className='transition hover:text-gray-900'>Home</Link>
                <span aria-hidden='true'>/</span>
                <span className='font-medium text-gray-800'>About</span>
            </nav>

            {/* Hero */}
            <section aria-labelledby='about-heading'>
                <div className='grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14'>

                    <div className='lg:col-span-6' data-aos='fade-right'>
                        <div className='flex items-center gap-3'>
                            <span aria-hidden='true' className='h-px w-8 bg-gray-600' />
                            <p className={eyebrowClass}>About Forever</p>
                        </div>

                        <h1
                            id='about-heading'
                            className='mt-5 prata-regular text-[2.35rem] leading-[1.12] text-gray-900 sm:text-5xl xl:text-[3.4rem]'
                        >
                            Timeless style,
                            <span className='block'>made for every day.</span>
                        </h1>

                        <p className='mt-6 max-w-xl text-sm leading-7 text-gray-600 sm:text-base'>
                            Forever is a modern clothing store built around a simple idea: well-chosen
                            pieces should feel effortless today and stay relevant for years to come.
                            We bring together timeless classics and contemporary designs for women,
                            men, and kids — all in one place.
                        </p>

                        <div className='mt-8 flex flex-wrap items-center gap-x-7 gap-y-3'>
                            <Link
                                to='/collection'
                                className='group inline-flex items-center justify-center gap-3 bg-black px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-gray-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900'
                            >
                                Explore Collection
                                <ArrowRight className='h-4 w-4 transition-transform duration-300 group-hover:translate-x-1' />
                            </Link>

                            <a
                                href='#story'
                                className='group inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.18em] text-gray-800 transition-colors hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900'
                            >
                                <span className='border-b border-gray-400 pb-1 transition-colors group-hover:border-gray-900'>
                                    Discover Our Story
                                </span>
                                <ArrowDown className='h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5' />
                            </a>
                        </div>

                        <dl className='mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-gray-200 pt-6 sm:gap-8'>
                            <div className='flex flex-col-reverse gap-1.5'>
                                <dt className='text-[10px] font-medium uppercase tracking-[0.18em] text-gray-500 sm:text-[11px]'>
                                    Curated styles
                                </dt>
                                <dd className='prata-regular text-2xl text-gray-900 sm:text-3xl'>
                                    {products.length}
                                </dd>
                            </div>
                            <div className='flex flex-col-reverse gap-1.5'>
                                <dt className='text-[10px] font-medium uppercase tracking-[0.18em] text-gray-500 sm:text-[11px]'>
                                    Collections
                                </dt>
                                <dd className='prata-regular text-2xl text-gray-900 sm:text-3xl'>
                                    {collectionCount}
                                </dd>
                            </div>
                            <div className='flex flex-col-reverse gap-1.5'>
                                <dt className='text-[10px] font-medium uppercase tracking-[0.18em] text-gray-500 sm:text-[11px]'>
                                    Easy returns
                                </dt>
                                <dd className='prata-regular text-2xl text-gray-900 sm:text-3xl'>
                                    7 days
                                </dd>
                            </div>
                        </dl>
                    </div>

                    <div className='lg:col-span-6' data-aos='fade-left' data-aos-delay='100'>
                        <div className='grid grid-cols-12 gap-3 sm:gap-4'>
                            <div className='col-span-12 overflow-hidden bg-[#f4f1ec] sm:col-span-8'>
                                <img
                                    src={assets.about_img}
                                    alt='Flat lay of a knitted sweater, denim, ankle boots, and everyday essentials'
                                    className='aspect-square w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03] sm:aspect-[4/5]'
                                />
                            </div>

                            <div className='col-span-12 grid grid-cols-2 gap-3 sm:col-span-4 sm:flex sm:flex-col sm:gap-4'>
                                <div className='min-h-44 overflow-hidden bg-[#fbe9e9] sm:min-h-0 sm:flex-1'>
                                    <img
                                        src={assets.hero_img}
                                        alt='Model wearing a black scarf against a soft pink backdrop'
                                        className='h-full w-full object-cover object-[78%_center] transition-transform duration-700 ease-out hover:scale-[1.03]'
                                    />
                                </div>

                                <div className='flex flex-col justify-between bg-[#f5f3ef] p-4 sm:p-5'>
                                    <p className='prata-regular text-base leading-snug text-gray-900 sm:text-lg lg:text-xl'>
                                        Fewer, better pieces.
                                    </p>
                                    <p className='mt-4 text-[10px] font-medium uppercase tracking-[0.2em] text-gray-500'>
                                        Our philosophy
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* Promise strip */}
            <section
                aria-label='The Forever promise'
                className={`relative left-1/2 mt-14 w-screen -translate-x-1/2 border-y border-gray-200 bg-[#f8f7f4] py-4 sm:mt-16 ${sectionPadding}`}
            >
                <ul className='grid grid-cols-2 gap-x-4 gap-y-3 text-center text-[10px] font-medium uppercase tracking-[0.2em] text-gray-600 sm:grid-cols-4 sm:text-[11px]'>
                    {PROMISES.map((promise) => (
                        <li key={promise}>{promise}</li>
                    ))}
                </ul>
            </section>

            {/* Story */}
            <section
                id='story'
                aria-labelledby='story-heading'
                className='scroll-mt-6 py-16 sm:py-24'
            >
                <div className='mx-auto max-w-3xl text-center' data-aos='fade-up'>
                    <p className={eyebrowClass}>Our Story</p>
                    <h2
                        id='story-heading'
                        className='mt-4 prata-regular text-3xl leading-tight text-gray-900 sm:text-4xl lg:text-[2.75rem]'
                    >
                        Dress well, simply.
                    </h2>

                    <p className='mt-6 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8'>
                        Forever began with a simple belief: getting dressed should feel easy. Instead
                        of chasing every passing trend, we focus on pieces with clean lines,
                        comfortable fabrics, and a timeless appeal.
                    </p>
                    <p className='mt-4 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8'>
                        From everyday essentials to standout layers, every style is chosen to move
                        with you — through busy weekdays, slow weekends, and everything in between.
                        For women, men, and kids, we keep fashion simple, accessible, and made to last
                        beyond the season.
                    </p>

                    <div className='mt-8 flex items-center justify-center gap-4'>
                        <span aria-hidden='true' className='h-px w-10 bg-gray-300' />
                        <p className='prata-regular text-lg text-gray-800'>The Forever Team</p>
                        <span aria-hidden='true' className='h-px w-10 bg-gray-300' />
                    </div>
                </div>
            </section>

            {/* Values */}
            <section
                aria-labelledby='values-heading'
                className={`relative left-1/2 w-screen -translate-x-1/2 border-y border-gray-200 bg-[#f7f6f3] py-16 sm:py-20 ${sectionPadding}`}
            >
                <div className='grid gap-10 lg:grid-cols-12 lg:gap-14'>

                    <div className='lg:col-span-4' data-aos='fade-right'>
                        <p className={eyebrowClass}>Why Forever</p>
                        <h2
                            id='values-heading'
                            className='mt-4 prata-regular text-3xl leading-tight text-gray-900 sm:text-4xl'
                        >
                            Good style should feel effortless.
                        </h2>
                        <p className='mt-5 max-w-md text-sm leading-7 text-gray-600'>
                            We keep the focus on what matters: considered design, comfortable
                            fabrics, and a shopping experience that respects your time.
                        </p>
                    </div>

                    <div className='grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8'>
                        {VALUES.map((value, index) => (
                            <article
                                key={value.title}
                                className='border-t border-gray-300 pt-5'
                                data-aos='fade-up'
                                data-aos-delay={index * 80}
                            >
                                <p className='text-[11px] font-medium tracking-[0.22em] text-gray-500'>
                                    {String(index + 1).padStart(2, '0')}
                                </p>
                                <h3 className='mt-3 prata-regular text-xl leading-snug text-gray-900 sm:text-2xl'>
                                    {value.title}
                                </h3>
                                <p className='mt-3 text-sm leading-6 text-gray-600'>
                                    {value.description}
                                </p>
                            </article>
                        ))}
                    </div>

                </div>
            </section>

            {/* Collections */}
            <section
                aria-labelledby='collections-heading'
                className='py-16 sm:py-24'
            >
                <div className='flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between' data-aos='fade-up'>
                    <div>
                        <p className={eyebrowClass}>Shop by Collection</p>
                        <h2
                            id='collections-heading'
                            className='mt-4 prata-regular text-3xl leading-tight text-gray-900 sm:text-4xl'
                        >
                            Something for everyone.
                        </h2>
                    </div>
                    <p className='max-w-sm text-sm leading-6 text-gray-600 sm:text-right'>
                        Explore considered staples and modern favorites for women, men, and kids.
                    </p>
                </div>

                <div className='mt-8 grid gap-4 sm:mt-10 sm:grid-cols-3 sm:gap-5'>
                    {collections.map((collection, index) => (
                        <Link
                            key={collection.name}
                            to='/collection'
                            aria-label={`Shop the ${collection.name} collection`}
                            className='group relative block aspect-[4/3] overflow-hidden bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 sm:aspect-[4/5]'
                            data-aos='fade-up'
                            data-aos-delay={index * 100}
                        >
                            <img
                                src={collection.image}
                                alt=''
                                loading='lazy'
                                className='h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]'
                            />
                            <div
                                aria-hidden='true'
                                className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent'
                            />
                            <div className='absolute inset-x-0 bottom-0 p-5 text-white sm:p-6'>
                                <p className='text-[10px] font-medium uppercase tracking-[0.22em] text-white/75'>
                                    {String(index + 1).padStart(2, '0')} — Collection
                                </p>
                                <div className='mt-2 flex items-end justify-between gap-4'>
                                    <div>
                                        <h3 className='prata-regular text-2xl leading-none sm:text-3xl'>
                                            {collection.name}
                                        </h3>
                                        <p className='mt-2 text-xs leading-5 text-white/85 sm:text-sm'>
                                            {collection.description}
                                        </p>
                                    </div>
                                    <span
                                        aria-hidden='true'
                                        className='flex h-10 w-10 shrink-0 items-center justify-center border border-white/50 transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-gray-900'
                                    >
                                        <ArrowUpRight className='h-4 w-4' />
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Call to action */}
            <section
                aria-labelledby='cta-heading'
                className={`relative left-1/2 w-screen -translate-x-1/2 bg-[#111111] py-16 text-white sm:py-20 ${sectionPadding}`}
            >
                <div className='flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between' data-aos='fade-up'>
                    <div className='max-w-2xl'>
                        <p className='text-[11px] font-medium uppercase tracking-[0.24em] text-white/60'>
                            Ready when you are
                        </p>
                        <h2
                            id='cta-heading'
                            className='mt-4 prata-regular text-3xl leading-tight sm:text-4xl lg:text-5xl'
                        >
                            Find something you&apos;ll keep coming back to.
                        </h2>
                        <p className='mt-4 max-w-xl text-sm leading-7 text-white/70 sm:text-base'>
                            Explore timeless staples and modern favorites for women, men, and kids —
                            all in one considered collection.
                        </p>
                    </div>

                    <div className='shrink-0'>
                        <Link
                            to='/collection'
                            className='group inline-flex items-center justify-center gap-3 bg-white px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-gray-900 transition-colors hover:bg-gray-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
                        >
                            Shop the Collection
                            <ArrowRight className='h-4 w-4 transition-transform duration-300 group-hover:translate-x-1' />
                        </Link>
                    </div>
                </div>
            </section>

        </main>
    )
}

export default About
