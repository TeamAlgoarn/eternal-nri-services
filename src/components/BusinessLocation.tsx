// Official Google Business Profile listing; its location is confirmed by the client.
const placeId = "ChIJJ4eI5Fw9rjsRqqFMihynd-4";
const businessName = "Eternal NRI services";
const address = "191, 2nd Floor, West of Chord Road, Service Road, Bengaluru, Karnataka 560086, India";
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(businessName + ", " + address)}&query_place_id=${placeId}`;
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}&destination_place_id=${placeId}`;

// Maps Embed API is free per request but requires a Google Cloud project and restricted API key.
const embedKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_API_KEY;
const embedUrl = embedKey
  ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(embedKey)}&q=place_id:${placeId}`
  : null;

export function BusinessLocation() {
  return (
    <section className="google-business-section" aria-labelledby="google-business-title">
      <div className="google-business-heading">
        <div>
          <div className="eyebrow">FIND US ON GOOGLE</div>
          <h3 id="google-business-title">Visit our Bengaluru office.</h3>
          <p>Find our verified location, directions and customer reviews on Google Maps.</p>
        </div>
        <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="google-business-profile-link">View Google Business Profile ↗</a>
      </div>
      <div className="google-business-grid">
        {embedUrl ? (
          <iframe className="google-business-map" title="Google Maps location for Eternal NRI Services, Bengaluru" src={embedUrl} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        ) : (
          <div className="google-business-map-fallback">
            <div className="google-map-icon" aria-hidden="true">⌖</div>
            <strong>Find Eternal NRI Service on Google Maps</strong>
            <p>Interactive map preview will be enabled after Google Maps configuration.</p>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer">Open location in Google Maps ↗</a>
          </div>
        )}
        <div className="google-business-info">
          <span className="google-business-category">GOOGLE BUSINESS PROFILE</span>
          <h4>Eternal NRI services</h4>
          <p>191, 2nd Floor, West of Chord Road, Service Road, Bengaluru, Karnataka 560086, India</p>
          <div className="google-business-actions">
            <a className="button" href={directionsUrl} target="_blank" rel="noopener noreferrer">Get directions ↗</a>
            <a className="google-business-review-link" href={mapsUrl} target="_blank" rel="noopener noreferrer">Read customer reviews on Google ↗</a>
          </div>
          <p className="google-business-note">Reviews, ratings, photos and opening hours are maintained on Google and may change.</p>
        </div>
      </div>
    </section>
  );
}
