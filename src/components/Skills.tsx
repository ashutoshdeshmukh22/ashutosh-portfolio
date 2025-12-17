import { skillsData } from '../data/portfolioData'
import './Skills.css'

const Skills = () => {
    return (
        <section id="skills" className="skills section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">
                        Skills & <span className="gradient-text">Technologies</span>
                    </h2>
                    <p className="section-subtitle">
                        {skillsData.subtitle}
                    </p>
                </div>

                <div className="skills-grid">
                    {skillsData.categories.map((category, index) => (
                        <div
                            key={category.id}
                            className="skill-category glass-card"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="category-header">
                                <span className="category-icon">{category.icon}</span>
                                <h3 className="category-title">{category.title}</h3>
                            </div>

                            <div className="skills-list">
                                {category.skills.map((skill, i) => (
                                    <div key={i} className="skill-item">
                                        <div className="skill-info">
                                            <span className="skill-name">{skill.name}</span>
                                            <span className="skill-percentage">{skill.level}%</span>
                                        </div>
                                        <div className="skill-bar">
                                            <div
                                                className="skill-progress"
                                                style={{ width: `${skill.level}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="skills-summary">
                    <div className="summary-card glass-card">
                        <h3>💡 Quick Facts</h3>
                        <ul>
                            {skillsData.quickFacts.map((fact, index) => (
                                <li key={index}>{fact}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Skills
