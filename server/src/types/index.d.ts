export interface UserPayload {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  isDeleted: false;
}
import { Role } from '@prisma/client';

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        role: Role;
      };
    }
  }
}

