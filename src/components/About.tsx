import { aboutData } from '../data/portfolioData'
import './About.css'

const About = () => {
    return (
        <section id="about" className="about section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">
                        About <span className="gradient-text">Me</span>
                    </h2>
                    <p className="section-subtitle">
                        {aboutData.subtitle}
                    </p>
                </div>

                <div className="about-content">
                    <div className="about-text">
                        {aboutData.paragraphs.map((paragraph, index) => (
                            <p key={index} className="about-paragraph">
                                {paragraph}
                            </p>
                        ))}

                        <div className="about-highlights">
                            {aboutData.highlights.map((highlight, index) => (
                                <div key={index} className="highlight-item">
                                    <div className="highlight-icon">{highlight.icon}</div>
                                    <div className="highlight-content">
                                        <h4>{highlight.title}</h4>
                                        <p>{highlight.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="about-image">
                        <div className="image-wrapper">
                            <div className="image-placeholder">
                                <div className="code-snippet">
                                    <div className="code-line">
                                        <span className="keyword">const</span>
                                        <span className="variable"> developer</span>
                                        <span className="operator"> = </span>
                                        <span className="bracket">{'{'}</span>
                                    </div>
                                    <div className="code-line indent">
                                        <span className="property">name:</span>
                                        <span className="string"> '{aboutData.codeSnippet.name}'</span>
                                        <span>,</span>
                                    </div>
                                    <div className="code-line indent">
                                        <span className="property">role:</span>
                                        <span className="string"> '{aboutData.codeSnippet.role}'</span>
                                        <span>,</span>
                                    </div>
                                    <div className="code-line indent">
                                        <span className="property">focus:</span>
                                        <span className="string"> '{aboutData.codeSnippet.focus}'</span>
                                        <span>,</span>
                                    </div>
                                    <div className="code-line indent">
                                        <span className="property">stack:</span>
                                        <span className="number"> {aboutData.codeSnippet.stack}</span>
                                    </div>
                                    <div className="code-line">
                                        <span className="bracket">{'}'}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="image-decoration decoration-1"></div>
                            <div className="image-decoration decoration-2"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
