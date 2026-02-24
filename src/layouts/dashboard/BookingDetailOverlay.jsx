import BookingDetailContent from "./BookingDetailContent";
import "../../assets/css/booking-overlay.css";

const BookingDetailOverlay = ({ bookingId, onClose }) => {
  if (!bookingId) return null;

  return (
    <div className="booking-overlay">
      <div className="booking-overlay-box">
        <BookingDetailContent
          bookingId={bookingId}
          onClose={onClose}
        />
      </div>
    </div>
  );
};

export default BookingDetailOverlay;
