import { ArrowRight } from 'lucide-react';
import heroBg from '../assets/hero-bg.png';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
      <div className="hero-overlay"></div>
      <div className="container hero-content">
        <h2 className="hero-subtitle">Premium Campus Dining</h2>
        <h1 className="hero-title">
          Fuel Your <br />
          <span className="text-gold">Study Sessions.</span>
        </h1>
        <p className="hero-desc">
          Fresh, fast, and satisfying meals right here at CloudKitchen.
          Experience a variety of flavors designed for student life.
        </p>

        <button
          className="btn-primary"
          onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}
        >
          View Menu <ArrowRight size={20} />
        </button>
      </div>
    </section>
  );
};

export default Hero;
