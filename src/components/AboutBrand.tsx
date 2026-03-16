import './AboutBrand.css';

const AboutBrand = () => {
    return (
        <section className="about-section">
            <div className="container about-container">
                <div className="about-content">
                    <h2 className="about-title">More Than Just Meals.</h2>
                    <p className="about-text">
                        Born from a passion for great food and a love for quality, CloudKitchen is your daily fuel station.
                        We believe that every meal should be a moment of pure joy and energy.
                    </p>
                    <p className="about-text">
                        Based right here at Chinhoyi University of Technology, we curate the finest meals, snacks and drinks for students and staff.
                        From hearty lunches to quick study snacks, our food is made to satisfy.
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
                    <img src="/src/assets/about-canteen.png" alt="CloudKitchen Fresh Food" className="about-image" />
                </div>
            </div>
        </section>
    );
};

export default AboutBrand;
