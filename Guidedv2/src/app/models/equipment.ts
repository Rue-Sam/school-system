export interface Equipment {
  equipmentId: number;
  name: string;
  description: string;
    currentStockLevel: number | null;
  lastUpdated: string | null;
}
export interface EquipmentItem {
  equipmentId: number;
  quantity: number;
}

export interface CreateOrderDto {
  supplierId: number;
  description: string;
  orderDate: Date;
  equipmentIds?: number[] | null;
  medicationIds?: number[] | null;
  quantity: number; 
   orderedBy: string;// This is per item (can be extended to support per-ID mapping later)
}
export interface Supplier {
  supplierId: number;           // int instead of string
  supplierName: string;
  telephone?: string;
  address?: string;
  email
  ?: string;
}
export interface UpdateOrderStatusDto {
  status: string;
}
export interface ItemDeliveryDto {
  itemId: number;
  quantityDelivered: number;
}

export interface ConfirmDeliveryDto {
  orderId: number;
  deliveryDate: Date;
 deliveredItems: {
    itemId: number;
    quantityDelivered: number;
    type: string;
  }[];
}

