export const Photography = () => {
  const photos = [
    { id: 1, alt: 'Landscape Photography' },
    { id: 2, alt: 'Urban Architecture' },
    { id: 3, alt: 'Portrait Photography' },
    { id: 4, alt: 'Nature Photography' },
    { id: 5, alt: 'Street Photography' },
    { id: 6, alt: 'Creative Photography' }
  ]

  return (
    <section id="photography" className="photography-section">
      <div className="container">
        <div className="photography-content">
          <h2 className="section-title">My Clicks</h2>
          <p className="photography-subtitle">
            I also want to travel the world and capture the beauty of nature and people on my lens.
          </p>
          
          <div className="photo-grid">
            {photos.map((photo) => (
              <div key={photo.id} className="photo-item">
                <div className="photo-placeholder">
                  <span>📸</span>
                  <p>{photo.alt}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="photography-note">
            <p>
              Photography allows me to see the world from different perspectives, 
              much like frontend development - it's about capturing the perfect moment 
              and presenting it in the most beautiful way possible.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}