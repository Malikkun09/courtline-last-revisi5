import { BOOKING_URL } from '../../config/site';
import { trackEvent } from '../../lib/analytics';

export default function BookingLink({
  children,
  className,
  source = 'general',
  onClick,
  ...props
}) {
  const handleClick = (e) => {
    trackEvent('booking_button_clicked', { source });
    onClick?.(e);
  };

  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={handleClick}
      {...props}
    >
      {children}
    </a>
  );
}
