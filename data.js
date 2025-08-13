export const eventsData = [
    {
      id: 1,
      title: "Food Festival 2025",
      description: "A grand festival featuring cuisines from around the world, with live cooking demonstrations and food stalls.",
      date: "2025-05-15",
      time: "10:00 AM - 8:00 PM",
      location: "Central Park",
      image: "/api/placeholder/400/300",
      stallsAvailable: 20,
      stallsBooked: 12
    },
    {
      id: 2,
      title: "Tech Expo 2025",
      description: "Showcasing the latest technology innovations and gadgets from leading tech companies.",
      date: "2025-06-10",
      time: "9:00 AM - 6:00 PM",
      location: "Convention Center",
      image: "/api/placeholder/400/300",
      stallsAvailable: 40,
      stallsBooked: 25
    },
    {
      id: 3,
      title: "Craft Fair",
      description: "Annual craft fair featuring local artisans and handmade goods.",
      date: "2025-07-22",
      time: "11:00 AM - 7:00 PM",
      location: "Community Hall",
      image: "/api/placeholder/400/300",
      stallsAvailable: 30,
      stallsBooked: 18
    },
    {
      id: 4,
      title: "Farmers Market",
      description: "Weekly market offering fresh produce, baked goods, and artisanal products.",
      date: "Every Saturday",
      time: "8:00 AM - 1:00 PM",
      location: "Downtown Square",
      image: "/api/placeholder/400/300",
      stallsAvailable: 15,
      stallsBooked: 10
    }
  ];
  
  export const stallsData = [
    {
      id: 1,
      eventId: 1,
      title: "Corner Food Stall",
      description: "Premium location with high foot traffic. Perfect for food vendors.",
      size: "10x10 feet",
      price: 250,
      image: "/api/placeholder/400/300",
      amenities: ["Electricity", "Water supply", "Counter space"],
      isAvailable: true
    },
    {
      id: 2,
      eventId: 1,
      title: "Center Pavilion Stall",
      description: "Located at the center of the event area. Great visibility for all attendees.",
      size: "15x15 feet",
      price: 350,
      image: "/api/placeholder/400/300",
      amenities: ["Electricity", "Water supply", "Counter space", "Storage area"],
      isAvailable: true
    },
    {
      id: 3,
      eventId: 2,
      title: "Tech Demo Booth",
      description: "Equipped booth for tech product demonstrations.",
      size: "12x12 feet",
      price: 400,
      image: "/api/placeholder/400/300",
      amenities: ["High-speed internet", "Electricity", "Display counter", "LCD screen"],
      isAvailable: true
    },
    {
      id: 4,
      eventId: 3,
      title: "Artisan Craft Stall",
      description: "Perfect space for showcasing and selling handmade crafts.",
      size: "8x8 feet",
      price: 150,
      image: "/api/placeholder/400/300",
      amenities: ["Electricity", "Display shelves", "Sitting area"],
      isAvailable: true
    },
    {
      id: 5,
      eventId: 4,
      title: "Farmers Produce Stall",
      description: "Standard stall for selling fresh farm produce.",
      size: "10x8 feet",
      price: 100,
      image: "/api/placeholder/400/300",
      amenities: ["Canopy", "Table", "Cold storage access"],
      isAvailable: true
    }
  ];