import { useEffect, useState } from 'react'
import { personalInfo, heroData } from '../data/portfolioData'
import './Hero.css'

const Hero = () => {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        setIsVisible(true)
    }, [])

    return (
        <section id="home" className="hero section">
            <div className="container">
                <div className={`hero-content ${isVisible ? 'visible' : ''}`}>
                    <div className="hero-badge">
                        <span className="badge-dot"></span>
                        <span>{personalInfo.tagline}</span>
                    </div>

                    <h1 className="hero-title">
                        Hi, I'm <span className="gradient-text">{personalInfo.name}</span>
                    </h1>

                    <h2 className="hero-subtitle">
                        {personalInfo.title}
                    </h2>

                    <p className="hero-description">
                        {personalInfo.description}
                    </p>

                    <div className="hero-cta">
                        <a href="#contact" className="btn btn-primary">
                            <span>Get In Touch</span>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M4.5 10H15.5M15.5 10L10.5 5M15.5 10L10.5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </a>
                        <a href="#projects" className="btn btn-secondary">
                            <span>View Projects</span>
                        </a>
                    </div>

                    <div className="hero-stats">
                        <div className="stat-item">
                            <div className="stat-value gradient-text">{heroData.stats.experience}</div>
                            <div className="stat-label">{heroData.stats.experienceLabel}</div>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <div className="stat-value gradient-text">{heroData.stats.projects}</div>
                            <div className="stat-label">{heroData.stats.projectsLabel}</div>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <div className="stat-value gradient-text">{heroData.stats.technologies}</div>
                            <div className="stat-label">{heroData.stats.technologiesLabel}</div>
                        </div>
                    </div>
                </div>

                <div className="hero-visual">
                    {heroData.floatingCards.map((card, index) => (
                        <div key={index} className={`floating-card card-${index + 1}`}>
                            <div className="card-icon">{card.icon}</div>
                            <div className="card-text">{card.text}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Hero
