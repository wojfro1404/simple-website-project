export default function App() {
  return (
    <div className="page">

      {/* Header */}
      <div className="header">
        <h1>My Travel Photos</h1>
        <p>Trips and memories</p>
      </div>

      {/* Trip Cards */}
      <div className="container">

        <div className="card">
          <img src="https://images.unsplash.com/photo-1770848891773-9d866a56dd3d?w=600" alt="Beach" />
          <div className="card-content">
            <h2>Tropical Paradise</h2>
            <p><strong>Maldives</strong> - August 2024</p>
            <p>Beach vacation with clear waters.</p>
          </div>
        </div>

        <div className="card">
          <img src="https://images.unsplash.com/photo-1603741614725-2fbf5db380e1?w=600" alt="Mountains" />
          <div className="card-content">
            <h2>Mountain Adventure</h2>
            <p><strong>Swiss Alps</strong> - June 2024</p>
            <p>Hiking in the mountains.</p>
          </div>
        </div>

        <div className="card">
          <img src="https://images.unsplash.com/photo-1590077066281-edbd16178b7e?w=600" alt="Paris" />
          <div className="card-content">
            <h2>European City</h2>
            <p><strong>Paris</strong> - April 2024</p>
            <p>Exploring the city.</p>
          </div>
        </div>

        <div className="card">
          <img src="https://images.unsplash.com/photo-1724325095172-71da0b904c8d?w=600" alt="Japan" />
          <div className="card-content">
            <h2>Cherry Blossoms</h2>
            <p><strong>Tokyo</strong> - March 2024</p>
            <p>Spring in Japan.</p>
          </div>
        </div>

      </div>
    </div>
  );
}