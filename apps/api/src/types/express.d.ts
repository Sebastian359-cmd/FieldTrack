declare global {
  namespace Express {
    interface Request {
      usuario?: {
        id: string;
        rol: "ADMIN" | "INSPECTOR";
      };
    }
  }
}

export {};
