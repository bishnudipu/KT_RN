export interface Pet {
  id: number;
  device: number | null;
  ownerName: string;
  ownerEmail: string;
  ownerPhone: string;
  petName: string;
  species: string;
  breed: string;
  age: number;
  weight: string;
  gender: string;
  color: string;
  vaccinated: boolean;
  lastCheckup: string;
  nextCheckup: string;
  healthStatus: 'Healthy' | 'Needs Attention' | 'Critical';
  notes: string;
  avatar: string;
}
