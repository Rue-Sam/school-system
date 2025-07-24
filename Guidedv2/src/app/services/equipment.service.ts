import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CreateOrderDto  } from '../models/equipment';
import { Equipment, Supplier, ConfirmDeliveryDto } from '../models/equipment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EquipmentService {

  private apiUrl = 'http://192.168.0.164:5000/api/Equipment';

  constructor(private http: HttpClient) {}
 getAllSuppliers(): Observable<Supplier[]> {
    return this.http.get<Supplier[]>(`${this.apiUrl}/suppliers`);
  }
  placeEquipmentOrder(order: CreateOrderDto ): Observable<any> {
    return this.http.post(`${this.apiUrl}/order`, order);
  }
  updateOrderStatus(orderId: number, status: string) {
  return this.http.put<{ message: string }>(
    `${this.apiUrl}/${orderId}/status`,
    { status }
  );
}
// order.service.ts
getAllOrders() {
  return this.http.get<any[]>(`${this.apiUrl}/orders`);
}


  getAllEquipment(): Observable<Equipment[]> {
    return this.http.get<Equipment[]>(this.apiUrl);
  }
  addEquipment(equipment: Partial<Equipment>): Observable<any> {
    return this.http.post(this.apiUrl, equipment);
  }

  updateEquipment(equipment: Equipment): Observable<any> {
    return this.http.put(`${this.apiUrl}/${equipment.equipmentId}`, equipment);
  }

  deleteEquipment(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  confirmUnifiedDelivery(payload: ConfirmDeliveryDto) {
  return this.http.post<any>(`${this.apiUrl}/confirm-delivery`, payload);
}

}
