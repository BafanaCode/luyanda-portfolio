import { Fragment, useState } from 'react';

/** Browser-style frame around a screenshot, with graceful fallback if the image is missing. */
export default function ProjectPreview({ preview, lifecycle, name }) {
  const [imgError, setImgError] = useState(false);
  const showImage = preview.src && !imgError;

  return (
    <div className="preview">
      <div className="preview__bar" aria-hidden="true">
        <span className="preview__dots"><i /><i /><i /></span>
        <span className="preview__url mono">{preview.url}</span>
        <span className="preview__live mono"><span className="status-dot" />live</span>
      </div>
      <div className="preview__screen">
        {showImage ? (
          <img
            className="preview__img"
            src={preview.src}
            alt={preview.alt}
            width="1280"
            height="800"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : lifecycle ? (
          <div className="lifecycle" role="img" aria-label={`${name} incident lifecycle: ${lifecycle.join(', ')}`}>
            <p className="lifecycle__title mono">incident.lifecycle</p>
            <ol className="lifecycle__steps" aria-hidden="true">
              {lifecycle.map((step, i) => (
                <Fragment key={step}>
                  {i > 0 && <li className="lifecycle__link" />}
                  <li className="lifecycle__step">
                    <span className="lifecycle__node mono">{i + 1}</span>
                    <span className="lifecycle__label">{step}</span>
                  </li>
                </Fragment>
              ))}
            </ol>
          </div>
        ) : (
          <div className="lifecycle" role="img" aria-label={`${name} preview placeholder`}>
            <p className="lifecycle__title mono">{preview.url}</p>
          </div>
        )}
      </div>
    </div>
  );
}
