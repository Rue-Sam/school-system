import { Component, OnInit } from '@angular/core';
import { Equipment } from '../../../models/equipment';
import { EquipmentService } from '../../../services/equipment.service';

import { EquipmentItem, CreateOrder } from '../../../models/equipment';
import { ActivatedRoute } from '@angular/router'; 

@Component({
  selector: 'app-order',
  standalone: false,
  templateUrl: './order.component.html',
  styleUrl: './order.component.scss'
})
export class OrderComponent implements OnInit {
  equipmentList: Equipment[] = [];
  selectedItems: EquipmentItem[] = [];
  orderedBy: string = '';
  message: string = '';

  constructor(
    private equipmentService: EquipmentService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.equipmentService.getAllEquipment().subscribe(data => {
      this.equipmentList = data;

       // Check for prefill from route
   const preselectedId = this.route.snapshot.queryParamMap.get('selectedId');
    if (preselectedId) {
      const id = parseInt(preselectedId, 10);
      if (!isNaN(id)) {
        this.addItem(id);
      }
    }
  });
    

    // Simulate user
    const user = localStorage.getItem('loggedemployee');
    if (user) {
      const parsed = JSON.parse(user);
      this.orderedBy = parsed.firstName + ' ' + parsed.lastName ;
    }
  }
  
  getEquipmentName(id: number): string {
  const eq = this.equipmentList.find(e => e.equipmentId === id);
  return eq ? eq.name : '';
}
onEquipmentChange(event: Event): void {
  const selectElement = event.target as HTMLSelectElement;
  const equipmentId = parseInt(selectElement.value, 10);

  if (!isNaN(equipmentId)) {
    this.addItem(equipmentId);
  }
}


  addItem(equipmentId: number): void {
    if (!this.selectedItems.find(item => item.equipmentId === equipmentId)) {
      this.selectedItems.push({ equipmentId, quantity: 1 });
    }
  }

  removeItem(index: number): void {
    this.selectedItems.splice(index, 1);
  }

  placeOrder(): void {
    const order: CreateOrder = {
      orderedBy: this.orderedBy,
      equipmentItems: this.selectedItems
    };

    this.equipmentService.placeOrder(order).subscribe({
      next: () => {
        this.message = 'Order placed successfully!';
        this.selectedItems = [];
      },
      error: () => {
        this.message = 'Failed to place order.';
      }
    });
  }
}