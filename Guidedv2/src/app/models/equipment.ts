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

export interface CreateOrder {
  orderedBy: string;
  equipmentItems: EquipmentItem[];
}
