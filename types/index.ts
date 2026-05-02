export interface Property {
  id: string;
  name: string;
  location: string;
  price: string;
  type: string;
  bedrooms: number;
  bathrooms: number;
  image: string;
  features: string[];
}

export interface Testimonial {
  name: string;
  profession: string;
  comment: string;
  rating: number;
  initials: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Location {
  area: string;
  highlights: string[];
  latitude: number;
  longitude: number;
}
