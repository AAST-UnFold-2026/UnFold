export interface User {
  id?: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  role?: string;
  companyId?: string | null;
  companyRole?: string;
  [key: string]: unknown; // Allow additional properties
}
