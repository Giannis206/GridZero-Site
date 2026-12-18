import { createContext } from "react";

export type BookingContextValue = {
  isOpen: boolean;
  selectedSlot: string | null;
  openBooking: (slotLabel?: string) => void;
  closeBooking: () => void;
};

export const BookingContext = createContext<BookingContextValue | null>(null);
