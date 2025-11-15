import "./Hero.css"

function Hero() {
  return (
   <section className="hero">
        <div className="hero-overlay">
            <h1>Welcome to MOVIES 🎬</h1>
            <p>Discover the best movies and shows from around the world.</p>
            <button className="hero-btn">Explore Now</button>
        </div>
   </section>
  );
}

export default Hero