import {
    Globe,
    Code2,
    Layers,
    Database,
    MonitorSmartphone,
} from 'lucide-react'
import ServiceHero from '@/components/services/ServiceHero'
import FeatureGrid from '@/components/services/FeatureGrid'
import SectionWrapper from '@/components/shared/SectionWrapper'
import CTASection from '@/components/home/CTASection'
import { motion } from 'framer-motion'

const IT_FEATURES = [
    {
        id: 'custom-web',
        icon: MonitorSmartphone,
        title: 'Custom Web Application Development',
        description:
            'Full-stack enterprise web apps built with Laravel, React, and .NET Core — responsive, scalable, and production-hardened.',
    },
    {
        id: 'brick',
        icon: Layers,
        title: 'Brick-Oriented Enterprise Platforms',
        description:
            'Modular, infrastructure-aware platforms designed for real-time monitoring and multi-site operations.',
    },
    {
        id: 'erp',
        icon: Database,
        title: 'ERP & Workflow Systems',
        description:
            'End-to-end ERP platforms with role-based access, audit trails, and workflow automation for SME and enterprise clients.',
    },
    {
        id: 'corporate-sites',
        icon: Globe,
        title: 'Corporate Website Development',
        description:
            'High-performance corporate websites built for conversion, SEO, and brand excellence.',
    },
    {
        id: 'mnc',
        icon: Code2,
        title: 'MNC Collaborative Projects',
        description:
            'Engineering partnerships with large enterprises — white-label development, capacity augmentation, and project delivery.',
    },
]

const STACK_ITEMS = [
    { label: 'PHP / Laravel', color: 'rgba(255,91,31,0.7)' },
    { label: '.NET Core', color: 'rgba(102,51,204,0.8)' },
    { label: 'React', color: 'rgba(97,218,251,0.8)' },
    { label: 'Angular', color: 'rgba(221,0,49,0.7)' },
    { label: 'MySQL', color: 'rgba(0,113,176,0.8)' },
    { label: 'SQL Server', color: 'rgba(200,42,42,0.7)' },
]

const ITWeb = () => {
    return (
        <>
            <ServiceHero
                label="IT & Web Applications"
                headline="Enterprise Applications. Web-First Architecture."
                subtext="We design and deliver production-grade web applications, ERP systems, and enterprise platforms — built by a team with real delivery experience across industries."
                ctaLabel="Talk to Our Engineering Team"
                ctaHref="/contact"
                trustItems={['40 IT Developers', 'Laravel · React · .NET', 'MNC Collaborations']}
            />

            {/* Stack showcase */}
            <SectionWrapper className="section-gutter">
                <div
                    style={{
                        maxWidth: 1200,
                        margin: '0 auto',
                        padding: 'clamp(32px, 4vw, 56px) clamp(24px, 5vw, 80px)',
                    }}
                >
                    <p
                        className="text-label"
                        style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: 20 }}
                    >
                        Core Technology Stack
                    </p>
                    <div
                        style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: 10,
                            justifyContent: 'center',
                        }}
                    >
                        {STACK_ITEMS.map((item, i) => (
                            <motion.div
                                key={item.label}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.35, delay: i * 0.06 }}
                                style={{
                                    padding: '8px 20px',
                                    borderRadius: 8,
                                    border: `1px solid ${item.color}`,
                                    background: `${item.color}15`,
                                    fontSize: 13,
                                    fontFamily: 'JetBrains Mono, monospace',
                                    fontWeight: 600,
                                    color: 'var(--text-primary)',
                                    letterSpacing: '0.04em',
                                }}
                            >
                                {item.label}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </SectionWrapper>

            <FeatureGrid
                sectionLabel="Our Services"
                headline="From prototypes to production systems"
                subtext="We build software that runs real businesses — reliable, maintainable, and designed to grow with you."
                features={IT_FEATURES}
            />

            <CTASection />
        </>
    )
}

export default ITWeb
