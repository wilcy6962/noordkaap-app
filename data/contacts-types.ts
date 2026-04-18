export type Contact = {
  id: string;
  memberName: string;      // Naam clublid
  emergencyName: string;   // Noodcontact naam
  emergencyRelation: string; // Partner / ouder / broer etc
  emergencyPhone: string;
  bloodType?: string;
  allergies?: string;
  notes?: string;
  updatedAt: string;
};
