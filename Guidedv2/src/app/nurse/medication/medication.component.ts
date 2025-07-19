import { Component, OnInit } from '@angular/core';
import { MedicationService } from '../../services/medication.service';
import { Medication } from '../../models/medication';
import { MatDialog } from '@angular/material/dialog';
import { MedicationModalComponent } from './medication-modal/medication-modal.component';
import { Router } from '@angular/router';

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
      error: (err) => console.error(err)
    });
  }

  viewLearnerMedication(): void {
  this.router.navigate(['nurse/medication/learner-medication']);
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
      width: '500px',
      data: { mode: 'add' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'refresh') this.loadMedication();
    });
  }

  openEditModal(med: Medication): void {
    const dialogRef = this.dialog.open(MedicationModalComponent, {
      width: '500px',
      data: { mode: 'edit', medication: med }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'refresh') this.loadMedication();
    });
  }

  onDelete(med: Medication): void {
    if (confirm(`Delete ${med.medicationName}?`)) {
      this.medicationService.deleteMedication(med.medicationId).subscribe({
        next: () => {
          this.loadMedication();
          this.selectedMedication = null;
        },
        error: err => console.error(err)
      });
    }
  }

  orderMedication(): void {
    // Optional: route or open dialog for medication ordering
    console.log('Ordering:', this.selectedMedication);
  }
}