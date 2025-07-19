import { Component, OnInit } from '@angular/core';
import { MedicationService } from '../../services/medication.service';
import { Medication } from '../../models/medication';
import { MatDialog } from '@angular/material/dialog';
import { MedicationModalComponent } from './medication-modal/medication-modal.component';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-medication',
  standalone: false,
  templateUrl: './medication.component.html',
  styleUrl: './medication.component.scss'
})
export class MedicationComponent  implements OnInit {
  medications: Medication[] = [];
  selectedMedication: Medication | null = null;
   pagedList: Medication[] = [];

   searchTerm = '';
  pageSize = 10;
  currentPage = 1;
  totalPages = 1;

  constructor(private medicationService: MedicationService,
    private dialog: MatDialog,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadMedication();
  }

  loadMedication(): void {
    this.medicationService.getAllMedications().subscribe({
      next: (data) => {
        this.medications = data;
        this.updatePagedList();
      },
      error: () => {
        Swal.fire('Error', 'Failed to load medication list.', 'error');
      }
    });
  }

  updatePagedList(): void {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    const filtered = this.medications.filter(m =>
      m.medicationName?.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      m.description?.toLowerCase().includes(this.searchTerm.toLowerCase())
    );

    this.totalPages = Math.ceil(filtered.length / this.pageSize);
    this.pagedList = filtered.slice(start, end);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePagedList();
    }
  }

  applyFilter(): void {
    this.currentPage = 1;
    this.updatePagedList();
  }

  toggleSelection(med: Medication): void {
    this.selectedMedication = this.selectedMedication === med ? null : med;
  }

  openAddModal(): void {
    const dialogRef = this.dialog.open(MedicationModalComponent, {
       width: '600px',
      data: { mode: 'add' }
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === true) {
        // Refresh the list only if modal returned true (successful add/edit)
        this.loadMedication();
         Swal.fire({
          icon: 'success',
          title: 'Medication added successfully',
          timer: 1500,
          showConfirmButton: false
        });
      }
    });
  }

  openEditModal(med: Medication): void {
    const dialogRef = this.dialog.open(MedicationModalComponent, {
      width: '500px',
      data: { mode: 'edit', medication: med }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'refresh') {
        this.loadMedication();
        Swal.fire({
          icon: 'success',
          title: 'Medication updated successfully',
          timer: 1500,
          showConfirmButton: false
        });
      }
    });
  }

  onDelete(med: Medication): void {
    Swal.fire({
      title: `Delete "${med.medicationName}"?`,
      text: "This action cannot be undone.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel'
    }).then(result => {
      if (result.isConfirmed) {
        this.medicationService.deleteMedication(med.medicationId).subscribe({
          next: () => {
            this.loadMedication();
            this.selectedMedication = null;
            Swal.fire('Deleted!', `"${med.medicationName}" has been deleted.`, 'success');
          },
          error: () => {
            Swal.fire('Error', 'Failed to delete medication.', 'error');
          }
        });
      }
    });
  }

  orderMedication(): void {
   if (!this.selectedMedication) return;

  this.router.navigate(['/admin/order','medication'], {
    queryParams: { selectedId: this.selectedMedication.medicationId }
  });
}
 
}