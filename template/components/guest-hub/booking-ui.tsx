"use client";

import { useState } from "react";
import { Calendar, Users, Moon, ChevronRight, Check, Smartphone } from "lucide-react";
import { cn } from "@/lib/utils";

interface Room {
  id: string;
  name: string;
  type: string;
  price: number;
  originalPrice?: number;
  amenities: string[];
  available: boolean;
  image?: string;
}

interface BookingUIProps {
  rooms?: Room[];
  onBook?: (room: Room) => void;
}

const defaultRooms: Room[] = [
  {
    id: "1",
    name: "Savanna Suite",
    type: "Premium Suite",
    price: 8500,
    originalPrice: 10000,
    amenities: ["King Bed", "Safari View", "Jacuzzi"],
    available: true,
  },
  {
    id: "2",
    name: "Garden Villa",
    type: "Deluxe Room",
    price: 5500,
    amenities: ["Queen Bed", "Garden View", "Balcony"],
    available: true,
  },
  {
    id: "3",
    name: "Forest Lodge",
    type: "Standard Room",
    price: 3500,
    amenities: ["Double Bed", "Forest View"],
    available: false,
  },
];

export function BookingUI({ rooms = defaultRooms, onBook }: BookingUIProps) {
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
  const [checkIn] = useState("Apr 15, 2026");
  const [checkOut] = useState("Apr 18, 2026");
  const [guests] = useState(2);
  const [showPayment, setShowPayment] = useState(false);

  const handleBookNow = (room: Room) => {
    setSelectedRoom(room.id);
    setShowPayment(true);
    onBook?.(room);
  };

  const selectedRoomData = rooms.find((r) => r.id === selectedRoom);

  if (showPayment && selectedRoomData) {
    return (
      <div className="p-4 space-y-4">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={() => setShowPayment(false)}
            className="w-8 h-8 rounded-full bg-muted flex items-center justify-center"
          >
            <ChevronRight className="w-4 h-4 rotate-180 text-foreground" />
          </button>
          <h2 className="text-lg font-bold text-foreground">Complete Booking</h2>
        </div>

        {/* Booking Summary */}
        <div className="glass rounded-2xl p-4 space-y-3">
          <h3 className="font-semibold text-foreground">{selectedRoomData.name}</h3>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Check-in</span>
            <span className="font-medium text-foreground">{checkIn}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Check-out</span>
            <span className="font-medium text-foreground">{checkOut}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Guests</span>
            <span className="font-medium text-foreground">{guests} Adults</span>
          </div>
          <div className="border-t border-border pt-3 flex items-center justify-between">
            <span className="font-semibold text-foreground">Total (3 nights)</span>
            <span className="text-xl font-bold text-primary">
              ETB {(selectedRoomData.price * 3).toLocaleString()}
            </span>
          </div>
        </div>

        {/* Telebirr Payment Button */}
        <button className="w-full py-4 rounded-2xl flex items-center justify-center gap-3 transition-all hover:opacity-90 active:scale-[0.98]"
          style={{
            background: "linear-gradient(135deg, #00A651 0%, #006837 100%)",
          }}
        >
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <Smartphone className="w-5 h-5" style={{ color: "#00A651" }} />
          </div>
          <span className="text-white font-semibold text-lg">Pay with Telebirr</span>
        </button>

        <p className="text-xs text-center text-muted-foreground">
          Secure payment powered by Telebirr. Your booking will be confirmed instantly.
        </p>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-lg font-bold text-foreground">Book Your Stay</h2>

      {/* Date & Guest Selector */}
      <div className="glass rounded-2xl p-4 space-y-3">
        <div className="flex items-center gap-3 pb-3 border-b border-border">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Calendar className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">Check-in - Check-out</p>
            <p className="font-medium text-foreground">{checkIn} - {checkOut}</p>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Users className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">Guests</p>
            <p className="font-medium text-foreground">{guests} Adults</p>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </div>
      </div>

      {/* Room List */}
      <div className="space-y-3">
        <h3 className="font-semibold text-foreground flex items-center gap-2">
          <Moon className="w-4 h-4 text-primary" />
          Available Rooms
        </h3>

        {rooms.map((room) => (
          <div
            key={room.id}
            className={cn(
              "glass rounded-2xl p-4 transition-all",
              !room.available && "opacity-50",
              selectedRoom === room.id && "ring-2 ring-primary"
            )}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="font-semibold text-foreground">{room.name}</h4>
                <p className="text-sm text-muted-foreground">{room.type}</p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2">
                  {room.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through">
                      ETB {room.originalPrice.toLocaleString()}
                    </span>
                  )}
                  <span className="text-lg font-bold text-primary">
                    ETB {room.price.toLocaleString()}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">per night</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-3">
              {room.amenities.map((amenity, idx) => (
                <span
                  key={idx}
                  className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium"
                >
                  {amenity}
                </span>
              ))}
            </div>

            <button
              onClick={() => handleBookNow(room)}
              disabled={!room.available}
              className={cn(
                "w-full py-3 rounded-xl font-semibold text-sm transition-all",
                room.available
                  ? "bg-primary text-primary-foreground hover:bg-primary/90"
                  : "bg-muted text-muted-foreground cursor-not-allowed"
              )}
            >
              {room.available ? (
                <span className="flex items-center justify-center gap-2">
                  <Check className="w-4 h-4" />
                  Book Now
                </span>
              ) : (
                "Sold Out"
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
