import React from 'react';

interface FormattedTextProps {
  text: string;
  className?: string;
}

const TEAM_PATTERN = /(MI FAMILIA INA|KONCOKU INA)/g;

/**
 * Renders text while italicizing official 3x3 team names
 * (MI FAMILIA INA and KONCOKU INA) across cards, timelines, and modals.
 */
export const FormattedText: React.FC<FormattedTextProps> = ({ text, className }) => {
  const parts = text.split(TEAM_PATTERN);

  return (
    <span className={className}>
      {parts.map((part, idx) =>
        part === 'MI FAMILIA INA' || part === 'KONCOKU INA' ? (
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
