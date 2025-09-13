export interface Service {
  id: string;
  name: string;
  duration: number;
  price: number;
}

export interface ServiceCategory {
  categoryName: string;
  items: Service[];
}

export interface TimeSlot {
  id: string;
  time: string;
  available: boolean;
}

export interface Staff {
  id: string;
  name: string;
  expertise: string;
  experience: number;
  rating: number;
  imageUrl: string;
}

export const services: ServiceCategory[] = [
  {
    categoryName: 'Manicure',
    items: [
      { id: 'man-1', name: 'Classic Manicure', duration: 30, price: 25 },
      { id: 'man-2', name: 'Gel Manicure', duration: 45, price: 40 },
      { id: 'man-3', name: 'Spa Manicure', duration: 60, price: 50 },
    ],
  },
  {
    categoryName: 'Pedicure',
    items: [
      { id: 'ped-1', name: 'Classic Pedicure', duration: 45, price: 35 },
      { id: 'ped-2', name: 'Gel Pedicure', duration: 60, price: 55 },
      { id: 'ped-3', name: 'Luxury Spa Pedicure', duration: 75, price: 70 },
    ],
  },
  {
    categoryName: 'Nail Art',
    items: [
      { id: 'art-1', name: 'Simple Design (2 nails)', duration: 15, price: 10 },
      { id: 'art-2', name: 'Complex Design (all nails)', duration: 45, price: 30 },
      { id: 'art-3', name: 'French Tips', duration: 20, price: 15 },
    ],
  },
];

export const timeSlots: TimeSlot[] = [
  { id: 'time-1', time: '09:00', available: true },
  { id: 'time-2', time: '09:30', available: true },
  { id: 'time-3', time: '10:00', available: false },
  { id: 'time-4', time: '10:30', available: true },
  { id: 'time-5', time: '11:00', available: true },
  { id: 'time-6', time: '11:30', available: true },
  { id: 'time-7', time: '12:00', available: false },
  { id: 'time-8', time: '12:30', available: true },
  { id: 'time-9', time: '14:00', available: true },
  { id: 'time-10', time: '14:30', available: false },
  { id: 'time-11', time: '15:00', available: true },
  { id: 'time-12', time: '15:30', available: true },
];

export const staff: Staff[] = [
  {
    id: 'staff-1',
    name: 'Jessica',
    expertise: 'Gel & Nail Art',
    experience: 5,
    rating: 4.9,
    imageUrl: 'https://picsum.photos/seed/staff1/200/200',
  },
  {
    id: 'staff-2',
    name: 'Maria',
    expertise: 'Manicure & Pedicure Specialist',
    experience: 8,
    rating: 5.0,
    imageUrl: 'https://picsum.photos/seed/staff2/200/200',
  },
  {
    id: 'staff-3',
    name: 'Chloe',
    expertise: 'Acrylics Expert',
    experience: 3,
    rating: 4.7,
    imageUrl: 'https://picsum.photos/seed/staff3/200/200',
  },
   {
    id: 'staff-4',
    name: 'Anyone',
    expertise: 'First available specialist',
    experience: 0,
    rating: 5.0,
    imageUrl: 'https://picsum.photos/seed/staff4/200/200',
  },
];
