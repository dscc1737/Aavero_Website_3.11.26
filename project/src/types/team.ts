export interface TeamMember {
  id: number;
  name: string;
  title: string;
  image: string;
  department: string;
  expertise: string[];
  bio: string;
  education: string;
}

export interface TeamFilter {
  label: string;
  value: string;
}