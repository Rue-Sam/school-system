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

        // ✅ Updated filtering using item.type
       this.equipmentOrders = this.orders.filter(order =>
  order.description?.toLowerCase().includes('equipment') || 
  order.supplierName?.toLowerCase().includes('equip')
);

this.medicationOrders = this.orders.filter(order =>
  order.description?.toLowerCase().includes('medication') || 
  order.supplierName?.toLowerCase().includes('med')
);

        console.log('Items in first order:', this.orders[0]?.items);

        this.orders.forEach((order, index) => {
  console.log(`Order ${index} items:`);
  order.items?.forEach((item: any) => console.log(item));
});





       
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
      error: (err) => {
  const errorMessage = typeof err.error === 'string'
    ? err.error
    : err.error?.message || 'Failed to confirm delivery.';

  Swal.fire('Error', errorMessage, 'error');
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

  // ✅ Correct structure: itemId is explicitly included
  const deliveredItems: { itemId: number; quantityDelivered: number; type: string }[] = [];

  if (selectedOrder.items && selectedOrder.items.length > 0) {
    for (const item of selectedOrder.items) {
      if (!item.itemId || !item.type) {
        console.warn('Invalid item structure:', item);
        continue;
      }

      deliveredItems.push({
        itemId: item.itemId, // This must exist
        quantityDelivered: item.quantity || 0,
        type: item.type?.toLowerCase() || ''
      });
    }
  }

  if (deliveredItems.length === 0) {
    Swal.fire('Warning', 'No valid items found for delivery.', 'warning');
    return;
  }

  const dto = {
    orderId,
    deliveryDate,
    deliveredItems
  };

  this.equipmentService.confirmUnifiedDelivery(dto).subscribe({
    next: (res) => {
      Swal.fire('Success', res.message || 'Delivery confirmed!', 'success');
      this.loadOrders();
    },
    error: (err) => {
      console.error('Delivery confirm error:', err);
      Swal.fire('Error', err.error?.message || 'Failed to confirm delivery.', 'error');
    }
  });

  console.log('DTO sent:', JSON.stringify(dto, null, 2));
}


}