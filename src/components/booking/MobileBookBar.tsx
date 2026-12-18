import { useBooking } from "../../context/useBooking";
import { BookingButton } from "./BookingButton";

export function MobileBookBar() {
  const { isOpen } = useBooking();
  if (isOpen) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[color:var(--hairline)] bg-[color:rgb(20_20_20_/_0.96)] p-3 lg:hidden">
      <BookingButton className="w-full" />
    </div>
  );
}
