declare namespace Express {
  export interface UserPayload {
    id: number;
    role: string;
    tenantCode: string;
  }

  export interface Request {
    tenantId?: number;
    tenantCode?: string;
    userId?: number;
    userRole?: string;
    user?: UserPayload;
  }
}
