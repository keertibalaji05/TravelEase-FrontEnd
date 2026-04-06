export interface User {
  userId?: number;
  name?: string;
  email?: string;
  phone?: string;
  role?: string;
  enabled?: boolean;
}

export interface LoginRequest  { email: string; password: string; }
export interface LoginResponse { token: string; userId: number; name: string; role: string; email?: string; }
export interface RegisterRequest { name: string; email: string; password: string; phone: string; role: string; }

export interface Property { propertyId?: number; name: string; location: string; }
export interface RoomType { typeId?: number; typeName: string; capacity: number; }
export interface Room {
  roomId?: number; roomNumber: string; capacity: number;
  price: number; available?: boolean;
  property?: Property; roomType?: RoomType;
}

export interface Reservation {
  reservationId?: number; userId: number; roomId: number;
  checkInDate: string; checkOutDate: string;
}
export interface Stay {
  stayId?: number; reservationId: number; userId: number;
  checkInDate: string; checkOutDate: string; status?: string;
}
export interface Bill {
  billId?: number; reservationId: number; userId: number;
  amount: number; billDate?: string; status?: string;
}
export interface ServiceRequest {
  requestId?: number; userId: number;
  requestType: string; description: string; status?: string;
}
export interface Rating {
  id: string; roomId: number; userId: number; userName: string;
  stars: number; comment: string; date: string;
}
