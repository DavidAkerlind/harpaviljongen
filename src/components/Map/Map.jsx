import { useState } from 'react';
import './map.css';

const QUERY = 'Harpaviljongen, Södra Fiskartorpsvägen 29, 114 33 Stockholm';
const MAP_SRC = `https://maps.google.com/maps?q=${encodeURIComponent(
	QUERY,
)}&t=m&z=16&output=embed&iwloc=near`;
const MAPS_LINK = 'https://maps.app.goo.gl/S3mPSRHvyqAbTYzUA';

// The Google map loads only after a click: until then nothing is sent to Google, so the
// visitor's IP address doesn't reach Google just by opening the home page (GDPR).
// Nothing is remembered between visits, so this adds no browser storage of its own.
function Map() {
	const [show, setShow] = useState(false);

	return (
		<div className="map">
			<div className="map__frame">
				{show ? (
					<iframe
						title="Karta till Café Harpaviljongen"
						src={MAP_SRC}
						referrerPolicy="no-referrer-when-downgrade"
						height="100%"
						width="100%"
					/>
				) : (
					<div className="map__placeholder">
						<p className="map__address">
							Södra Fiskartorpsvägen 29
							<br />
							114 33 Stockholm
						</p>
						<button
							type="button"
							className="map__button"
							onClick={() => setShow(true)}>
							Visa karta
						</button>
						<p className="map__note">
							Kartan hämtas från Google, som då får din IP-adress.{' '}
							<a
								href={MAPS_LINK}
								target="_blank"
								rel="noopener noreferrer">
								Öppna i Google Maps
							</a>
						</p>
					</div>
				)}
			</div>
		</div>
	);
}

export default Map;
