import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-brand">
                    <h3>KAYLA SWEETS</h3>
                    <p>Elevating joy, one bite at a time.</p>
                </div>
                <div className="footer-links">
                    <div className="footer-col">
                        <h4>Shop</h4>
                        <a href="#">Chocolates</a>
                        <a href="#">Sweets</a>
                        <a href="#">Gift Boxes</a>
                    </div>
                    <div className="footer-col">
                        <h4>Support</h4>
                        <a href="#">Contact</a>
                        <a href="#">Shipping</a>
                        <a href="#">Returns</a>
                    </div>
                    <div className="footer-col">
                        <h4>Social</h4>
                        <a href="https://instagram.com/kayla_sweets" target="_blank" rel="noopener noreferrer">Instagram</a>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Kayla Sweets. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
