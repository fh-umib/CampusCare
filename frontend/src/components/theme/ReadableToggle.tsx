import { useTheme } from '../../context/ThemeContext';

/** One click for larger text and stronger contrast (#65). Remembered on this device. */
export function ReadableToggle({ className = '' }: { className?: string }) {
  const { readable, toggleReadable } = useTheme();
  const label = readable ? 'Shkronja normale' : 'Shkronja më të mëdha dhe kontrast më i fortë';
  return (
    <button
      type="button"
      className={`cc-theme-toggle cc-readable-toggle ${className}`}
      onClick={toggleReadable}
      aria-pressed={readable}
      aria-label="Shkronja më të mëdha dhe kontrast më i fortë"
      title={label}
    >
      <span aria-hidden="true">Aa</span>
    </button>
  );
}
