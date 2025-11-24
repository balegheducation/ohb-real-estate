export interface Listing {
  type: 'property' | 'project' | 'land';
  id: string;
  name: string;
  imageUrl: string[];
  price?: number;
  priceRange?: string;
  city: string;
  neighborhood?: string;
  details: string;
  sqFtOrArea: string;
  createdAt: Date;
}

