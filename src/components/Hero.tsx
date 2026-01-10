import { ArrowRight } from 'lucide-react';
import heroBg from '../assets/hero-bg.png';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
      <div className="hero-overlay"></div>
      <div className="container hero-content">
        <h2 className="hero-subtitle">Premium Confectionery</h2>
        <h1 className="hero-title">
          Taste the Joy <br />
          <span className="text-gold">In Every Bite.</span>
        </h1>
        <p className="hero-desc">
          Handcrafted in Zimbabwe. Designed for the sweet tooth.
          Experience the fusion of rich flavors and delightful treats.
        </p>

        <button
          className="btn-primary"
          onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Shop Collection <ArrowRight size={20} />
        </button>
      </div>
    </section>
  );
};

export default Hero;
