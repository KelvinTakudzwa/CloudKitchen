import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-brand">
                    <h3>CLOUDKITCHEN</h3>
                    <p>Fueling your campus life, one meal at a time.</p>
                </div>
                <div className="footer-links">
                    <div className="footer-col">
                        <h4>Menu</h4>
                        <a href="#">Breakfast</a>
                        <a href="#">Lunch</a>
                        <a href="#">Snacks & Drinks</a>
                    </div>
                    <div className="footer-col">
                        <h4>Support</h4>
                        <a href="#">Contact</a>
                        <a href="#">Shipping</a>
                        <a href="#">Returns</a>
                    </div>
                    <div className="footer-col">
                        <h4>Social</h4>
                        <a href="https://instagram.com/hundredmedia72025" target="_blank" rel="noopener noreferrer">Instagram</a>
                        <a href="https://tiktok.com/@garba622" target="_blank" rel="noopener noreferrer">TikTok</a>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} CloudKitchen. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
