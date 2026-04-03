"use client";

import { useState } from "react";
import { 
  X, 
  Sparkles, 
  UtensilsCrossed, 
  Dumbbell, 
  Waves, 
  Coffee, 
  TreePine,
  Star,
  Clock,
  ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ServiceItem {
  id: string;
  name: string;
  description: string;
  priceLevel: "$" | "$$" | "$$$";
  image: string;
  rating: number;
  duration?: string;
  available: boolean;
}

interface ServiceCategory {
  id: string;
  name: string;
  icon: React.ElementType;
  color: string;
  items: ServiceItem[];
}

const serviceCategories: ServiceCategory[] = [
  {
    id: "spa",
    name: "Spa & Wellness",
    icon: Sparkles,
    color: "from-pink-500 to-rose-500",
    items: [
      {
        id: "spa-1",
        name: "Savanna Deep Tissue Massage",
        description: "90-minute full body massage with African shea butter and essential oils",
        priceLevel: "$$$",
        image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&h=300&fit=crop",
        rating: 4.9,
        duration: "90 min",
        available: true,
      },
      {
        id: "spa-2",
        name: "Ethiopian Coffee Scrub",
        description: "Exfoliating body treatment using locally sourced coffee grounds",
        priceLevel: "$$",
        image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&h=300&fit=crop",
        rating: 4.7,
        duration: "60 min",
        available: true,
      },
      {
        id: "spa-3",
        name: "Couples Retreat Package",
        description: "Side-by-side massages with champagne and private garden view",
        priceLevel: "$$$",
        image: "https://images.unsplash.com/photo-1591343395082-e120087004b4?w=400&h=300&fit=crop",
        rating: 5.0,
        duration: "120 min",
        available: true,
      },
      {
        id: "spa-4",
        name: "Facial Rejuvenation",
        description: "Anti-aging facial with natural African botanicals",
        priceLevel: "$$",
        image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&h=300&fit=crop",
        rating: 4.6,
        duration: "45 min",
        available: false,
      },
    ],
  },
  {
    id: "restaurant",
    name: "Restaurant & Dining",
    icon: UtensilsCrossed,
    color: "from-amber-500 to-orange-500",
    items: [
      {
        id: "rest-1",
        name: "Safari Sunset Dinner",
        description: "5-course tasting menu with panoramic savanna views",
        priceLevel: "$$$",
        image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop",
        rating: 4.9,
        duration: "2.5 hrs",
        available: true,
      },
      {
        id: "rest-2",
        name: "Traditional Ethiopian Feast",
        description: "Authentic injera platter with variety of wots and tibs",
        priceLevel: "$$",
        image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop",
        rating: 4.8,
        duration: "1.5 hrs",
        available: true,
      },
      {
        id: "rest-3",
        name: "Poolside BBQ Lunch",
        description: "Grilled meats and seafood served by the infinity pool",
        priceLevel: "$$",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop",
        rating: 4.5,
        duration: "1 hr",
        available: true,
      },
      {
        id: "rest-4",
        name: "Private Chef Experience",
        description: "Personal chef prepares custom menu in your villa",
        priceLevel: "$$$",
        image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&h=300&fit=crop",
        rating: 5.0,
        available: true,
      },
    ],
  },
  {
    id: "fitness",
    name: "Fitness & Activities",
    icon: Dumbbell,
    color: "from-emerald-500 to-teal-500",
    items: [
      {
        id: "fit-1",
        name: "Sunrise Yoga Session",
        description: "Morning yoga overlooking the savanna with expert instructor",
        priceLevel: "$",
        image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop",
        rating: 4.8,
        duration: "60 min",
        available: true,
      },
      {
        id: "fit-2",
        name: "Personal Training",
        description: "One-on-one session with certified fitness coach",
        priceLevel: "$$",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop",
        rating: 4.7,
        duration: "60 min",
        available: true,
      },
    ],
  },
  {
    id: "pool",
    name: "Pool & Lounge",
    icon: Waves,
    color: "from-cyan-500 to-blue-500",
    items: [
      {
        id: "pool-1",
        name: "Cabana Day Pass",
        description: "Private poolside cabana with drinks and snacks included",
        priceLevel: "$$",
        image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop",
        rating: 4.6,
        available: true,
      },
      {
        id: "pool-2",
        name: "Sunset Pool Party",
        description: "DJ, cocktails, and swimming under the African sky",
        priceLevel: "$$",
        image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=400&h=300&fit=crop",
        rating: 4.9,
        duration: "4 hrs",
        available: true,
      },
    ],
  },
];

interface ServicesSectionProps {
  className?: string;
}

export function ServicesSection({ className }: ServicesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const closeModal = () => {
    setSelectedCategory(null);
    setSelectedService(null);
  };

  const handleBookNow = (service: ServiceItem) => {
    setSelectedService(service);
  };

  return (
    <>
      <div className={cn("p-4", className)}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-foreground">Resort Services</h2>
            <p className="text-sm text-muted-foreground">Explore and book experiences</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {serviceCategories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category)}
                className="glass rounded-2xl p-4 text-left transition-all hover:scale-[1.02] hover:shadow-lg active:scale-[0.98] group"
              >
                <div className={cn(
                  "w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center mb-3 transition-transform group-hover:scale-110",
                  category.color
                )}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-foreground text-sm mb-1">{category.name}</h3>
                <p className="text-xs text-muted-foreground">{category.items.length} options</p>
                <div className="flex items-center gap-1 mt-2 text-primary">
                  <span className="text-xs font-medium">Explore</span>
                  <ChevronRight className="w-3 h-3" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Modal */}
      {selectedCategory && !selectedService && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={closeModal}
          />
          
          {/* Modal Content */}
          <div className="relative w-full max-w-md max-h-[85vh] bg-card rounded-t-3xl sm:rounded-3xl overflow-hidden animate-in slide-in-from-bottom duration-300">
            {/* Header */}
            <div className={cn(
              "bg-gradient-to-br p-6 text-white",
              selectedCategory.color
            )}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <selectedCategory.icon className="w-8 h-8" />
                  <h2 className="text-xl font-bold">{selectedCategory.name}</h2>
                </div>
                <button
                  onClick={closeModal}
                  className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-white/80 text-sm">
                {selectedCategory.items.length} experiences available
              </p>
            </div>

            {/* Service Cards */}
            <div className="p-4 overflow-y-auto max-h-[60vh] space-y-4">
              {/* {% for service in category.services %} */}
              {selectedCategory.items.map((service) => (
                <div
                  key={service.id}
                  className={cn(
                    "glass rounded-2xl overflow-hidden transition-all",
                    !service.available && "opacity-60"
                  )}
                >
                  {/* Large Image */}
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded-full">
                      {service.priceLevel}
                    </div>
                    {!service.available && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <span className="bg-destructive text-destructive-foreground text-xs font-bold px-3 py-1 rounded-full">
                          Fully Booked
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-bold text-foreground text-base leading-tight">
                        {service.name}
                      </h3>
                      <div className="flex items-center gap-1 bg-savanna-gold/20 px-2 py-0.5 rounded-full">
                        <Star className="w-3 h-3 text-savanna-gold fill-savanna-gold" />
                        <span className="text-xs font-semibold text-savanna-gold">
                          {service.rating}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                      {service.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {service.duration && (
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            <span className="text-xs">{service.duration}</span>
                          </div>
                        )}
                      </div>

                      <button
                        onClick={() => service.available && handleBookNow(service)}
                        disabled={!service.available}
                        className={cn(
                          "px-4 py-2 rounded-full font-semibold text-sm transition-all",
                          service.available
                            ? "bg-primary text-primary-foreground hover:bg-primary/90 active:scale-95"
                            : "bg-muted text-muted-foreground cursor-not-allowed"
                        )}
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {/* {% endfor %} */}
            </div>
          </div>
        </div>
      )}

      {/* Booking Confirmation Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedService(null)}
          />
          
          {/* Modal Content */}
          <div className="relative w-full max-w-sm bg-card rounded-3xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="relative h-48 overflow-hidden">
              <img
                src={selectedService.image}
                alt={selectedService.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-white font-bold text-lg mb-1">{selectedService.name}</h3>
                <div className="flex items-center gap-2">
                  <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded-full">
                    {selectedService.priceLevel}
                  </span>
                  <div className="flex items-center gap-1 bg-savanna-gold/80 px-2 py-1 rounded-full">
                    <Star className="w-3 h-3 text-white fill-white" />
                    <span className="text-xs font-semibold text-white">{selectedService.rating}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6">
              <p className="text-sm text-muted-foreground mb-6">{selectedService.description}</p>

              {/* Date/Time Selection Placeholder */}
              <div className="space-y-3 mb-6">
                <div className="p-3 rounded-xl bg-muted/50 border border-border">
                  <label className="text-xs text-muted-foreground block mb-1">Select Date</label>
                  <input 
                    type="date" 
                    className="w-full bg-transparent text-foreground font-medium focus:outline-none"
                    defaultValue={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div className="p-3 rounded-xl bg-muted/50 border border-border">
                  <label className="text-xs text-muted-foreground block mb-1">Select Time</label>
                  <select className="w-full bg-transparent text-foreground font-medium focus:outline-none">
                    <option>10:00 AM</option>
                    <option>11:00 AM</option>
                    <option>2:00 PM</option>
                    <option>3:00 PM</option>
                    <option>4:00 PM</option>
                  </select>
                </div>
              </div>

              {/* Telebirr Payment Button */}
              <button className="w-full py-4 rounded-2xl font-bold text-white transition-all hover:opacity-90 active:scale-[0.98] flex items-center justify-center gap-3"
                style={{ background: "linear-gradient(135deg, #00A651 0%, #006837 100%)" }}
              >
                <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                  <span className="text-[#00A651] font-bold text-xs">T</span>
                </div>
                <span>Pay with Telebirr</span>
              </button>

              <p className="text-xs text-center text-muted-foreground mt-4">
                Secure payment powered by Telebirr
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
