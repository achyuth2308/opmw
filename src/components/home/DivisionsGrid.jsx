import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Headphones, Monitor, LayoutDashboard, ArrowUpRight } from 'lucide-react'
import SectionWrapper from '@/components/shared/SectionWrapper'
import { DIVISIONS } from '@/constants/divisions'

const iconMap = { Headphones, Monitor, LayoutDashboard }

const cardVariants = {
    hidden: { opacity: 0, y: 32 },
    show: (i) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] },
    }),
}

const DivisionsGrid = () => {
    const ref = useRef(null)

    return (
        <SectionWrapper
            className="section-gutter"
            style={{ padding: 'clamp(64px, 8vw, 120px) clamp(24px, 5vw, 80px)' }}
        >
            <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                {/* Section header */}
                <div style={{ textAlign: 'center', marginBottom: 56 }}>
                    <div className="section-divider" style={{ margin: '0 auto 16px' }} />
                    <p className="text-label" style={{ color: 'var(--accent)', marginBottom: 12 }}>
                        Our Divisions
                    </p>
                    <h2
                        style={{
                            fontSize: 'clamp(32px, 4vw, 52px)',
                            fontWeight: 700,
                            letterSpacing: '-0.03em',
                            color: 'var(--text-primary)',
                            lineHeight: 1.15,
                        }}
                    >
                        Everything under one roof
                    </h2>
                </div>

                {/* Cards grid */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: 20,
                    }}
                >
                    {DIVISIONS.map((division, i) => {
                        const Icon = division.icon || Monitor
                        return (
                            <motion.div
                                key={division.id}
                                custom={i}
                                variants={cardVariants}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, margin: '-60px' }}
                                whileHover={{
                                    y: -4,
                                    boxShadow: '0 16px 56px rgba(110,231,250,0.14)',
                                    borderColor: 'rgba(110,231,250,0.22)',
                                    transition: { duration: 0.3 },
                                }}
                                style={{
                                    background: 'var(--surface-2)',
                                    border: '1px solid var(--border)',
                                    borderRadius: 14,
                                    padding: 'clamp(24px, 3vw, 36px)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: 20,
                                    cursor: 'pointer',
                                    position: 'relative',
                                    overflow: 'hidden',
                                }}
                            >
                                {/* Top corner glow */}
                                <div
                                    aria-hidden="true"
                                    style={{
                                        position: 'absolute',
                                        top: 0,
                                        right: 0,
                                        width: 120,
                                        height: 120,
                                        background:
                                            'radial-gradient(circle at top right, rgba(110,231,250,0.06) 0%, transparent 70%)',
                                        pointerEvents: 'none',
                                    }}
                                />

                                {/* Icon + arrow row */}
                                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                                    <div className="icon-wrapper">
                                        <Icon size={22} />
                                    </div>
                                    <Link
                                        to={division.href}
                                        aria-label={`Learn more about ${division.title}`}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            width: 32,
                                            height: 32,
                                            borderRadius: 8,
                                            border: '1px solid var(--border)',
                                            color: 'var(--text-muted)',
                                            transition: 'all 200ms ease',
                                            textDecoration: 'none',
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.borderColor = 'rgba(110,231,250,0.3)'
                                            e.currentTarget.style.color = 'var(--accent)'
                                            e.currentTarget.style.background = 'var(--accent-dim)'
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.borderColor = 'var(--border)'
                                            e.currentTarget.style.color = 'var(--text-muted)'
                                            e.currentTarget.style.background = 'transparent'
                                        }}
                                    >
                                        <ArrowUpRight size={15} />
                                    </Link>
                                </div>

                                {/* Title + description */}
                                <div>
                                    <h3
                                        style={{
                                            fontSize: 18,
                                            fontWeight: 600,
                                            color: 'var(--text-primary)',
                                            marginBottom: 10,
                                            letterSpacing: '-0.01em',
                                        }}
                                    >
                                        {division.title}
                                    </h3>
                                    <p
                                        style={{
                                            fontSize: 14,
                                            color: 'var(--text-secondary)',
                                            lineHeight: 1.7,
                                        }}
                                    >
                                        {division.description}
                                    </p>
                                </div>

                                {/* Tags */}
                                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 'auto' }}>
                                    {division.tags.map((tag) => (
                                        <span key={tag} className="tag-chip">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </SectionWrapper>
    )
}

export default DivisionsGrid
