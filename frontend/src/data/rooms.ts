
export interface Room {
  id: number;
  name: string;
  image: string;
  guests: number;
  price: number;
}

export const rooms: Room[] = [
  {
    id: 1,
    name: "Deluxe Double Room",
    image: "/images/rooms/deluxe-double.jpg",
    guests: 2,
    price: 65,
  },
  {
    id: 2,
    name: "Superior Double Room",
    image: "/images/rooms/superior-double.jpg",
    guests: 2,
    price: 85,
  },
  {
    id: 3,
    name: "Family Room",
    image: "/images/rooms/family-room.jpg",
    guests: 4,
    price: 110,
  },
  {
    id: 4,
    name: "Balcony Room",
    image: "/images/rooms/balcony-room.jpg",
    guests: 2,
    price: 95,
  },
  {
    id: 5,
    name: "Standard Double Room",
    image: "/images/rooms/standard-double.jpg",
    guests: 2,
    price: 55,
  },
];
