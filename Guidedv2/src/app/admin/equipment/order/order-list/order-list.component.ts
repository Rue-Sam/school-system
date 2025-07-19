import { Component, OnInit } from '@angular/core';
import { EquipmentService } from '../../../../services/equipment.service';
import { UpdateOrderStatusDto, ConfirmDeliveryDto } from '../../../../models/equipment';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-order-list',
  standalone: false,
  templateUrl: './order-list.component.html',
  styleUrl: './order-list.component.scss'
})
export class OrderListComponent implements OnInit {
  orders: any[] = [];
  equipmentOrders: any[] = [];
  medicationOrders: any[] = [];

  constructor(private equipmentService: EquipmentService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.equipmentService.getAllOrders().subscribe({
      next: (res) => {
        this.orders = res;

        // Separate them
        this.equipmentOrders = res.filter(o => o.equipmentOrders && o.equipmentOrders.length > 0);
        this.medicationOrders = res.filter(o => o.medicationOrders && o.medicationOrders.length > 0);
      },
      error: () => {
        Swal.fire('Error', 'Failed to load orders.', 'error');
      }
    });
  }

  getSelectValue(event: Event): string {
    const target = event.target as HTMLSelectElement;
    return target?.value || '';
  }

  updateStatus(orderId: number, newStatus: string): void {
    const dto: UpdateOrderStatusDto = { status: newStatus };
    this.equipmentService.updateOrderStatus(orderId, dto.status).subscribe({
      next: (res) => {
        Swal.fire('Success', res.message, 'success');
        this.loadOrders();
      },
      error: () => {
        Swal.fire('Error', 'Failed to update status.', 'error');
      }
    });
  }

  confirmDelivery(orderId: number): void {
    const deliveryDate = new Date();
    const selectedOrder = this.orders.find(o => o.orderId === orderId);
    if (!selectedOrder) {
      Swal.fire('Error', 'Order not found.', 'error');
      return;
    }

    const items: { itemId: number; quantityDelivered: number }[] = [];

    if (selectedOrder.equipmentOrders) {
      for (const eq of selectedOrder.equipmentOrders) {
        items.push({ itemId: eq.equipmentId, quantityDelivered: eq.quantity });
      }
    }

    if (selectedOrder.medicationOrders) {
      for (const med of selectedOrder.medicationOrders) {
        items.push({ itemId: med.medicationId, quantityDelivered: med.quantity });
      }
    }

    const dto: ConfirmDeliveryDto = {
      orderId: orderId,
      deliveryDate,
      items
    };

    this.equipmentService.confirmUnifiedDelivery(dto).subscribe({
      next: (res) => {
        Swal.fire('Success', res.message || 'Delivery confirmed!', 'success');
        this.loadOrders();
      },
      error: (err) => {
        Swal.fire('Error', err.error || 'Failed to confirm delivery.', 'error');
      }
    });
  }
}
