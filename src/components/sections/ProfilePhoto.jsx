import { useState } from 'react';
import { profile } from '../../data/profile.js';

const sources = [profile.photo, ...(profile.photoFallbacks ?? [])];

/**
 * Portrait frame. Loads `public/images/profile.jpg` (falling back to `.jpeg` if present)
 * and displays a minimal placeholder when no image file is available.
 */
export default function ProfilePhoto() {
  const [index, setIndex] = useState(0);
  const src = sources[index];

  return (
    <figure className="photo">
      <span className="photo__corner photo__corner--tl mono">[ portrait ]</span>
      <span className="photo__corner photo__corner--br mono">{profile.location.split(',')[0].toLowerCase()}</span>
      <div className="photo__frame">
        {src ? (
          <img
            className="photo__img"
            src={src}
            alt={`Portrait of ${profile.name}`}
            width="640"
            height="800"
            fetchPriority="high"
            onError={() => setIndex((i) => i + 1)}
          />
        ) : (
          <div className="photo__placeholder" role="img" aria-label="Portrait placeholder for Luyanda Nhlapho">
            <span className="photo__initials">LN</span>
            <span className="photo__hint mono">public/images/profile.jpg</span>
          </div>
        )}
      </div>
    </figure>
  );
}
