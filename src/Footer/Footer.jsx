import "./Footer.css"
function Footer() {
  return (
     <footer className="footer">
      <div className="footer-content">
        <h2 className="footer-logo">🎬 Movies</h2>

        <ul className="footer-links">
          <li>Home</li>
          <li>Movies</li>
          <li>TV Shows</li>
          <li>About</li>
          <li>Contact</li>
        </ul>

        <p className="footer-copy">
          © {new Date().getFullYear()} Movies — All Rights Reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer;