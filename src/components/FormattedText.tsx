import React from 'react';

interface FormattedTextProps {
  text: string;
  className?: string;
}

const ITALIC_NAMES_PATTERN = /(MI FAMILIA INA|KONCOKU INA|Mi Familia|Basket Rabu Bahagia)/g;
const ITALIC_NAMES = new Set([
  'MI FAMILIA INA',
  'KONCOKU INA',
  'Mi Familia',
  'Basket Rabu Bahagia',
]);

/**
 * Renders text while italicizing official 3x3 team and basketball community
 * names (MI FAMILIA INA, KONCOKU INA, Mi Familia, and Basket Rabu Bahagia).
 */
export const FormattedText: React.FC<FormattedTextProps> = ({ text, className }) => {
  const parts = text.split(ITALIC_NAMES_PATTERN);

  return (
    <span className={className}>
      {parts.map((part, idx) =>
        ITALIC_NAMES.has(part) ? (
          <em key={idx} className="italic font-medium">
            {part}
          </em>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        )
      )}
    </span>
  );
};
