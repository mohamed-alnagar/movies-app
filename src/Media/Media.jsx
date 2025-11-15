import "./Media.css"
export default function MediaList({ items }) {
  return (
    <main className="media-container">
      {items.map((item) => (
        <div key={item.id} className="media-card">
          <img src={item.image} alt={item.title} className="media-image" />
          <div className="media-info">
            <h3>{item.title}</h3>
            <p>
              {item.genre} | {item.year}
            </p>
            <span>⭐ {item.rating}</span>
          </div>
        </div>
      ))}
    </main>
  );
}
