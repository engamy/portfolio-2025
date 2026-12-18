import React from 'react';

/** The close button every lightbox uses, so they all look and sit the same:
    a dark circle in the top right corner with a drawn X. Styled by
    .lightbox-x in index.css. */
const LightboxClose: React.FC<{ onClose: () => void; label?: string }> = ({
  onClose,
  label = 'Close'
}) => (
  <button
    type="button"
    className="lightbox-x"
    onClick={e => {
      // The overlay behind it closes on click too; one close is enough.
      e.stopPropagation();
      onClose();
    }}
    aria-label={label}
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  </button>
);

export default LightboxClose;
