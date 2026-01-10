import './AboutBrand.css';

const AboutBrand = () => {
    return (
        <section className="about-section">
            <div className="container about-container">
                <div className="about-content">
                    <h2 className="about-title">More Than Just Sweets.</h2>
                    <p className="about-text">
                        Born from a passion for sweetness and a love for quality, Kayla Sweets started as a simple dream.
                        We believe that every treat should be a moment of pure joy and happiness.
                    </p>
                    <p className="about-text">
                        Based in Zimbabwe, we curate the finest chocolates and candies for those with a sweet tooth.
                        From the bustling streets of Harare to your special celebrations, our sweets are made to delight.
                    </p>
                    <div className="about-stats">
                        <div className="stat-item">
                            <span className="stat-number">100%</span>
                            <span className="stat-label">Delicious</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">ZW</span>
                            <span className="stat-label">Locally Made</span>
                        </div>
                    </div>
                </div>
                <div className="about-visual">
                    <div className="visual-box box-1"></div>
                    <div className="visual-box box-2"></div>
                </div>
            </div>
        </section>
    );
};

export default AboutBrand;
