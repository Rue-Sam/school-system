import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CreateOrder } from '../models/equipment';
import { Equipment } from '../models/equipment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EquipmentService {

  private apiUrl = 'https://localhost:7053/api/Equipment';

  constructor(private http: HttpClient) {}

  placeOrder(order: CreateOrder): Observable<any> {
    return this.http.post(`${this.apiUrl}/order`, order);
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

  confirmDelivery(orderId: number, deliveryDate: Date): Observable<any> {
  return this.http.post(
    `${this.apiUrl}/order/${orderId}/confirm`,
    { deliveryDate }
  );
}

}
