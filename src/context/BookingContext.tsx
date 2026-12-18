import { useCallback, useMemo, useState, type ReactNode } from "react";
import { BookingContext, type BookingContextValue } from "./booking-context";

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const openBooking = useCallback((slotLabel?: string) => {
    setSelectedSlot(slotLabel ?? null);
    setIsOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setIsOpen(false);
  }, []);

  const value = useMemo<BookingContextValue>(
    () => ({ isOpen, selectedSlot, openBooking, closeBooking }),
    [isOpen, selectedSlot, openBooking, closeBooking],
  );

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
}
