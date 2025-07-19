import { Component, OnInit } from '@angular/core';
import { EquipmentService } from '../../services/equipment.service';
import { Equipment } from '../../models/equipment';
import { MatDialog } from '@angular/material/dialog';
import { EquipmentModalComponent } from './equipment-modal/equipment-modal.component';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-equipment',
  standalone: false,
  templateUrl: './equipment.component.html',
  styleUrl: './equipment.component.scss'
})
export class EquipmentComponent implements OnInit {
  equipmentList: Equipment[] = [];
  filteredList: Equipment[] = [];
  pagedList: Equipment[] = [];
  selectedEquipment: Equipment | null = null;
  loading = true;

  searchTerm = '';
  currentPage = 1;
  pageSize = 10;
  totalPages = 1;

  constructor(
    private equipmentService: EquipmentService,
    private dialog: MatDialog,
    private router: Router
  ) {}

   ngOnInit(): void {
    this.loadEquipment();
  }

  loadEquipment(): void {
    this.equipmentService.getAllEquipment().subscribe({
      next: data => {
        this.equipmentList = data;
        this.loading = false;
        this.applyFilter();
      },
      error: err => {
        console.error(err);
        this.loading = false;
        Swal.fire('Error', 'Failed to load equipment list.', 'error');
      }
    });
  }
   applyFilter(): void {
    const term = this.searchTerm.toLowerCase();
    this.filteredList = this.equipmentList.filter(eq =>
      eq.name.toLowerCase().includes(term) ||
      eq.description.toLowerCase().includes(term)
    );
    this.currentPage = 1;
    this.updatePagedList();
  }

  updatePagedList(): void {
    const start = (this.currentPage - 1) * this.pageSize;
    this.pagedList = this.filteredList.slice(start, start + this.pageSize);
    this.totalPages = Math.ceil(this.filteredList.length / this.pageSize);
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.updatePagedList();
  }
  toggleSelection(eq: Equipment): void {
    this.selectedEquipment = this.selectedEquipment === eq ? null : eq;
  }



  openAddModal(): void {
    const dialogRef = this.dialog.open(EquipmentModalComponent, {
      width: '400px',
      data: null
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) this.loadEquipment();
      Swal.fire({
      icon: 'success',
      title: `Equipment added successfully`,
      timer: 1500,
      showConfirmButton: false
    });
    });
  }

  openEditModal(equipment: Equipment): void {
    const dialogRef = this.dialog.open(EquipmentModalComponent, {
      width: '400px',
      data: equipment
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) this.loadEquipment();
      Swal.fire({
      icon: 'success',
      title: `Equipment updated successfully`,
      timer: 1500,
      showConfirmButton: false
    });
    });
    
  }

  onDelete(eq: Equipment): void {
  Swal.fire({
    title: `Delete "${eq.name}"?`,
    text: "This action cannot be undone.",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Yes, delete it!',
    cancelButtonText: 'Cancel'
  }).then(result => {
    if (result.isConfirmed) {
      this.equipmentService.deleteEquipment(eq.equipmentId).subscribe({
        next: () => {
          this.loadEquipment();
          Swal.fire('Deleted!', `"${eq.name}" has been deleted.`, 'success');
        },
        error: () => {
          Swal.fire('Error', 'Failed to delete equipment.', 'error');
        }
      });
    }
  });
}


  orderEquipment(): void {
  if (!this.selectedEquipment) return;

  this.router.navigate(['/admin/order','/equipment'], {
    queryParams: { selectedId: this.selectedEquipment.equipmentId }
  });
}


}

