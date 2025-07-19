import { Component, OnInit } from '@angular/core';
import { GuardianService } from '../../services/guardian.service';
import { MedicationLevel } from '../../models/guardian';

@Component({
  selector: 'guardian-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  medicationLevels: MedicationLevel[] = [];
  learnerId: string = '';

  constructor(private guardianService: GuardianService) {}

  ngOnInit(): void {
    const storedLearner = localStorage.getItem('loggedlearner');
    if (storedLearner) {
      const learner = JSON.parse(storedLearner);
      this.learnerId = learner.learnerId;
      this.loadMedicationLevels();
    }
  }

  loadMedicationLevels() {
    this.guardianService.getMedicationLevels(this.learnerId).subscribe(data => {
      this.medicationLevels = data;
    });
  }

  getChartData() {
    return {
      labels: this.medicationLevels.map(m => m.medicationName),
      datasets: [{
        data: this.medicationLevels.map(m => m.quantityAvailable),
        label: 'Stock Level',
        backgroundColor: this.medicationLevels.map(m =>
          m.quantityAvailable <= 5 ? '#dc3545' :
          m.quantityAvailable <= 10 ? '#ffc107' :
          '#28a745'
        )
      }]
    };
  }

  get lowStockCount(): number {
    return this.medicationLevels.filter(m => m.quantityAvailable <= 5).length;
  }
}