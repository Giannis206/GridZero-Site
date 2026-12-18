import { useBooking } from "../../context/useBooking";

type BookingButtonProps = {
  className?: string;
  slotLabel?: string;
  variant?: "primary" | "ghost";
  children?: string;
};

export function BookingButton({
  className = "",
  slotLabel,
  variant = "primary",
  children = "Κλείσε Ραντεβού",
}: BookingButtonProps) {
  const { openBooking } = useBooking();

  return (
    <button
      type="button"
      className={`${variant === "primary" ? "btn-primary" : "btn-ghost"} ${className}`}
      onClick={() => openBooking(slotLabel)}
    >
      {children}
    </button>
  );
}
