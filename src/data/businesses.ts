export interface Business {
  id: number;
  name: string;
  category: string;
  categoryKey: string;
  location: string;
  phone: string;
  email: string;
  rating: number;
  description: string;
}

export const categories = [
  {
    key: 'SOD',
    name: 'SOD',
    description: 'Special Operations Division & Trade Services',
    icon: 'shield'
  },
  {
    key: 'BDC',
    name: 'BDC',
    description: 'Business Development Companies',
    icon: 'briefcase'
  },
  {
    key: 'PWC',
    name: 'PWC',
    description: 'Professional Services & Consulting',
    icon: 'building'
  },
  {
    key: 'Animal Health',
    name: 'Animal Health',
    description: 'Veterinary Services & Animal Products',
    icon: 'heart'
  },
  {
    key: 'Accounting',
    name: 'Accounting',
    description: 'Accounting Firms & Bookkeeping',
    icon: 'calculator'
  },
  {
    key: 'O-Level',
    name: 'O-Level',
    description: 'Secondary Education Resources',
    icon: 'book'
  },
  {
    key: 'AGR',
    name: 'AGR',
    description: 'Agriculture & Agribusiness',
    icon: 'wheat'
  }
];

export const businesses: Business[] = [
  // SOD Businesses
  {
    id: 1,
    name: 'Rwanda Security Services Ltd',
    category: 'SOD',
    categoryKey: 'SOD',
    location: 'Kigali, Rwanda',
    phone: '+250 788 123 456',
    email: 'info@rwandasecurity.rw',
    rating: 4.8,
    description: 'Professional security and trade services'
  },
  {
    id: 2,
    name: 'East Africa Trade Solutions',
    category: 'SOD',
    categoryKey: 'SOD',
    location: 'Kigali, Rwanda',
    phone: '+250 788 234 567',
    email: 'contact@eatradesolutions.rw',
    rating: 4.5,
    description: 'Cross-border trade facilitation'
  },
  {
    id: 3,
    name: 'Great Lakes Commerce',
    category: 'SOD',
    categoryKey: 'SOD',
    location: 'Kigali, Rwanda',
    phone: '+250 788 345 678',
    email: 'info@glcommerce.rw',
    rating: 4.3,
    description: 'Regional trade and logistics'
  },

  // BDC Businesses
  {
    id: 4,
    name: 'Rwanda Development Bank',
    category: 'BDC',
    categoryKey: 'BDC',
    location: 'Kigali, Rwanda',
    phone: '+250 788 456 789',
    email: 'info@rdb.rw',
    rating: 4.7,
    description: 'Business development and financing'
  },
  {
    id: 5,
    name: 'Business Growth Africa',
    category: 'BDC',
    categoryKey: 'BDC',
    location: 'Kigali, Rwanda',
    phone: '+250 788 567 890',
    email: 'contact@bgafrica.rw',
    rating: 4.4,
    description: 'SME development and consulting'
  },
  {
    id: 6,
    name: 'Innovation Hub Rwanda',
    category: 'BDC',
    categoryKey: 'BDC',
    location: 'Kigali, Rwanda',
    phone: '+250 788 678 901',
    email: 'hello@innovationhub.rw',
    rating: 4.6,
    description: 'Startup incubation and acceleration'
  },

  // PWC Businesses
  {
    id: 7,
    name: 'PWC Rwanda',
    category: 'PWC',
    categoryKey: 'PWC',
    location: 'Kigali, Rwanda',
    phone: '+250 788 789 012',
    email: 'info@pwc.co.rw',
    rating: 4.9,
    description: 'Audit, tax, and consulting services'
  },
  {
    id: 8,
    name: 'Deloitte East Africa',
    category: 'PWC',
    categoryKey: 'PWC',
    location: 'Kigali, Rwanda',
    phone: '+250 788 890 123',
    email: 'info@deloitte.co.rw',
    rating: 4.8,
    description: 'Professional services firm'
  },
  {
    id: 9,
    name: 'KPMG Rwanda',
    category: 'PWC',
    categoryKey: 'PWC',
    location: 'Kigali, Rwanda',
    phone: '+250 788 901 234',
    email: 'info@kpmg.co.rw',
    rating: 4.7,
    description: 'Audit, tax, and advisory services'
  },

  // Animal Health
  {
    id: 10,
    name: 'Rwanda Veterinary Services',
    category: 'Animal Health',
    categoryKey: 'Animal Health',
    location: 'Kigali, Rwanda',
    phone: '+250 789 012 345',
    email: 'info@rvs.gov.rw',
    rating: 4.5,
    description: 'Government veterinary services'
  },
  {
    id: 11,
    name: 'Animal Care Clinic',
    category: 'Animal Health',
    categoryKey: 'Animal Health',
    location: 'Kigali, Rwanda',
    phone: '+250 789 123 456',
    email: 'care@animalcare.rw',
    rating: 4.6,
    description: 'Pet care and veterinary clinic'
  },
  {
    id: 12,
    name: 'Livestock Solutions Rwanda',
    category: 'Animal Health',
    categoryKey: 'Animal Health',
    location: 'Kigali, Rwanda',
    phone: '+250 789 234 567',
    email: 'info@livestocksol.rw',
    rating: 4.4,
    description: 'Livestock health and products'
  },

  // Accounting
  {
    id: 13,
    name: 'Rwanda Accounting Academy',
    category: 'Accounting',
    categoryKey: 'Accounting',
    location: 'Kigali, Rwanda',
    phone: '+250 789 345 678',
    email: 'info@raa.ac.rw',
    rating: 4.7,
    description: 'Accounting education and training'
  },
  {
    id: 14,
    name: 'Prime Accounting Services',
    category: 'Accounting',
    categoryKey: 'Accounting',
    location: 'Kigali, Rwanda',
    phone: '+250 789 456 789',
    email: 'contact@primeacc.rw',
    rating: 4.5,
    description: 'Bookkeeping and accounting services'
  },
  {
    id: 15,
    name: 'Finance Partners Ltd',
    category: 'Accounting',
    categoryKey: 'Accounting',
    location: 'Kigali, Rwanda',
    phone: '+250 789 567 890',
    email: 'info@financepartners.rw',
    rating: 4.6,
    description: 'Financial consulting and accounting'
  },

  // O-Level
  {
    id: 16,
    name: 'Kigali Parents School',
    category: 'O-Level',
    categoryKey: 'O-Level',
    location: 'Kigali, Rwanda',
    phone: '+250 789 678 901',
    email: 'info@kps.ac.rw',
    rating: 4.8,
    description: 'Primary and secondary education'
  },
  {
    id: 17,
    name: 'Ecole Belge de Kigali',
    category: 'O-Level',
    categoryKey: 'O-Level',
    location: 'Kigali, Rwanda',
    phone: '+250 789 789 012',
    email: 'info@ebk.ac.rw',
    rating: 4.7,
    description: 'French and English education'
  },
  {
    id: 18,
    name: 'Nyarugenge Secondary School',
    category: 'O-Level',
    categoryKey: 'O-Level',
    location: 'Kigali, Rwanda',
    phone: '+250 789 890 123',
    email: 'info@nss.ac.rw',
    rating: 4.4,
    description: 'Government secondary school'
  },

  // AGR
  {
    id: 19,
    name: 'Rwanda Agriculture Board',
    category: 'AGR',
    categoryKey: 'AGR',
    location: 'Kigali, Rwanda',
    phone: '+250 789 901 234',
    email: 'info@rab.gov.rw',
    rating: 4.6,
    description: 'Agricultural development and research'
  },
  {
    id: 20,
    name: 'Tea & Coffee Cooperative',
    category: 'AGR',
    categoryKey: 'AGR',
    location: 'Kigali, Rwanda',
    phone: '+250 789 012 345',
    email: 'info@teacoffee.rw',
    rating: 4.8,
    description: 'Premium tea and coffee exports'
  },
  {
    id: 21,
    name: 'Farm Fresh Rwanda',
    category: 'AGR',
    categoryKey: 'AGR',
    location: 'Kigali, Rwanda',
    phone: '+250 780 123 456',
    email: 'sales@farmfresh.rw',
    rating: 4.5,
    description: 'Fresh produce and agribusiness'
  }
];

export function getBusinessesByCategory(category: string): Business[] {
  return businesses.filter(b => b.categoryKey === category);
}

export function searchBusinesses(query: string): Business[] {
  const lowerQuery = query.toLowerCase();
  return businesses.filter(b => 
    b.name.toLowerCase().includes(lowerQuery) ||
    b.category.toLowerCase().includes(lowerQuery) ||
    b.description.toLowerCase().includes(lowerQuery)
  );
}
