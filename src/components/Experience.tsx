import { experienceData } from '../data/portfolioData'
import './Experience.css'

const Experience = () => {
    return (
        <section id="experience" className="experience section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">
                        Work <span className="gradient-text">Experience</span>
                    </h2>
                    <p className="section-subtitle">
                        {experienceData.subtitle}
                    </p>
                </div>

                <div className="experience-timeline">
                    {experienceData.experiences.map((exp, index) => (
                        <div key={exp.id} className="timeline-item" style={{ animationDelay: `${index * 0.2}s` }}>
                            <div className="timeline-marker">
                                <div className="marker-dot"></div>
                                <div className="marker-line"></div>
                            </div>

                            <div className="timeline-content glass-card">
                                <div className="experience-header">
                                    <div>
                                        <h3 className="experience-position">{exp.position}</h3>
                                        <h4 className="experience-company">{exp.company}</h4>
                                    </div>
                                    <div className="experience-meta">
                                        <span className="experience-period">{exp.period}</span>
                                        <span className="experience-location">📍 {exp.location}</span>
                                    </div>
                                </div>

                                <p className="experience-description">{exp.description}</p>

                                <div className="experience-achievements">
                                    <h5>Key Achievements:</h5>
                                    <ul>
                                        {exp.achievements.map((achievement, i) => (
                                            <li key={i}>{achievement}</li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="experience-technologies">
                                    {exp.technologies.map((tech, i) => (
                                        <span key={i} className="tech-tag">{tech}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Experience
