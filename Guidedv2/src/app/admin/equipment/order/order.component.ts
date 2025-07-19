import { Component,Input, OnInit } from '@angular/core';
import { Equipment } from '../../../models/equipment';
import { Medication } from '../../../models/medication';
import { EquipmentService } from '../../../services/equipment.service';
import { MedicationService } from '../../../services/medication.service';
import { EquipmentItem, CreateOrderDto, Supplier   } from '../../../models/equipment';
import { ActivatedRoute } from '@angular/router'; 
import Swal from 'sweetalert2';

@Component({
  selector: 'app-order',
  standalone: false,
  templateUrl: './order.component.html',
  styleUrl: './order.component.scss'
})
export class OrderComponent implements OnInit {
   @Input() orderType: 'equipment' | 'medication' = 'equipment';
equipmentList: Equipment[] = [];
medicationList: Medication[] = [];
  equipmentSelections: { equipmentId: number; name: string; quantity: number }[] = [];
  medicationSelections: { medicationId: number; name: string; quantity: number }[] = [];
  quantity: number = 1;
  suppliers: Supplier[] = [];
  supplierId: number | null = null; 
  description: string = '';

  constructor(
    private equipmentService: EquipmentService,
    private medicationService: MedicationService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    
    this.route.paramMap.subscribe(params => {
    const type = params.get('orderType');
    if (type === 'medication' || type === 'equipment') {
      this.orderType = type;
    } else {
      this.orderType = 'equipment'; // default fallback
    }

    // Load relevant data
    if (this.orderType === 'equipment') {
      this.equipmentService.getAllEquipment().subscribe(data => this.equipmentList = data);
    } else {
      this.medicationService.getAllMedications().subscribe(data => this.medicationList = data);
    }

    this.equipmentService.getAllSuppliers().subscribe(data => {
      this.suppliers = data;
    });
  });
  }

toggleSelection(item: Equipment | Medication): void {
  if ('equipmentId' in item) {
    const found = this.equipmentSelections.find(e => e.equipmentId === item.equipmentId);
    if (found) {
      this.equipmentSelections = this.equipmentSelections.filter(e => e.equipmentId !== item.equipmentId);
    } else {
      this.equipmentSelections.push({ equipmentId: item.equipmentId, name: item.name, quantity: 1 });
    }
  } else if ('medicationId' in item) {
    const found = this.medicationSelections.find(m => m.medicationId === item.medicationId);
    if (found) {
      this.medicationSelections = this.medicationSelections.filter(m => m.medicationId !== item.medicationId);
    } else {
      this.medicationSelections.push({ medicationId: item.medicationId, name: item.medicationName, quantity: 1 });
    }
  }
}
getItemName(item: Equipment | Medication): string {
  return 'equipmentId' in item ? item.name : item.medicationName;
}

getItemQuantity(item: Equipment | Medication): number {
  return 'equipmentId' in item
    ? this.equipmentSelections.find(e => e.equipmentId === item.equipmentId)?.quantity || 1
    : this.medicationSelections.find(m => m.medicationId === item.medicationId)?.quantity || 1;
}
isItemSelected(item: Equipment | Medication): boolean {
  return 'equipmentId' in item
    ? this.equipmentSelections.some(e => e.equipmentId === item.equipmentId)
    : this.medicationSelections.some(m => m.medicationId === item.medicationId);
}

  updateQuantity(id: number, newQty: number): void {
    if (this.orderType === 'equipment') {
      const found = this.equipmentSelections.find(e => e.equipmentId === id);
      if (found) found.quantity = newQty;
    } else {
      const found = this.medicationSelections.find(m => m.medicationId === id);
      if (found) found.quantity = newQty;
    }
  }
  handleQuantityInput(event: Event, item: Equipment | Medication): void {
  const input = event.target as HTMLInputElement;
  const id = 'equipmentId' in item ? item.equipmentId : item.medicationId;
  const value = input?.valueAsNumber || 1;
  this.updateQuantity(id, value);
}


  isSelected(id: number): boolean {
    return this.orderType === 'equipment'
      ? this.equipmentSelections.some(e => e.equipmentId === id)
      : this.medicationSelections.some(m => m.medicationId === id);
  }

  getQuantity(id: number): number {
    return this.orderType === 'equipment'
      ? this.equipmentSelections.find(e => e.equipmentId === id)?.quantity || 1
      : this.medicationSelections.find(m => m.medicationId === id)?.quantity || 1;
  }
  get itemList(): (Equipment | Medication)[] {
  return this.orderType === 'equipment' ? this.equipmentList : this.medicationList;
}


  placeOrder(): void {
  const selections = this.orderType === 'equipment' ? this.equipmentSelections : this.medicationSelections;

  if (!this.supplierId || selections.length === 0) {
    Swal.fire('Error', 'Please select a supplier and at least one item.', 'error');
    return;
  }

  const user = JSON.parse(localStorage.getItem('loggedemployee') || '{}');
  const orderedBy = `${user.firstName} ${user.lastName}`.trim();

  const order: CreateOrderDto = {
    supplierId: this.supplierId,
    description: this.description,
    orderDate: new Date(),
    equipmentIds: this.orderType === 'equipment' ? selections.map(e => 'equipmentId' in e ? e.equipmentId : 0) : null,
    medicationIds: this.orderType === 'medication' ? selections.map(m => 'medicationId' in m ? m.medicationId : 0) : null,
    quantity: 1,
    orderedBy: orderedBy
  };

  console.log('Sending order:', order);

  const request = this.orderType === 'equipment'
    ? this.equipmentService.placeEquipmentOrder(order)
    : this.medicationService.placeMedicationOrder(order);

  request.subscribe({
    next: () => {
      Swal.fire('Success', `${this.orderType === 'equipment' ? 'Equipment' : 'Medication'} order placed successfully!`, 'success');
      this.equipmentSelections = [];
      this.medicationSelections = [];
      this.description = '';
      this.supplierId = null;
    },
    error: () => {
      Swal.fire('Error', `Failed to place ${this.orderType} order.`, 'error');
    }
  });
}
}
