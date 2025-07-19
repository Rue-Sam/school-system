import { Component, OnInit } from '@angular/core';
import { GuardianService } from '../../services/guardian.service';
import { MedicationLevel } from '../../models/guardian';

@Component({
  selector: 'app-learner-medication-levels',
  standalone: false,
  templateUrl: './learner-medication-levels.component.html',
  styleUrl: './learner-medication-levels.component.scss'
})
export class LearnerMedicationLevelsComponent implements OnInit {
  medicationLevels: MedicationLevel[] = [];
  learnerId: string = '';

  constructor(private guardianService: GuardianService) {}

  ngOnInit(): void {
    const storedLearner = localStorage.getItem('loggedlearner');
    if (storedLearner) {
      const learner = JSON.parse(storedLearner);
      this.learnerId = learner.learnerId;
      this.loadLevels();
    }
  }

  loadLevels() {
    this.guardianService.getMedicationLevels(this.learnerId).subscribe(data => {
      this.medicationLevels = data;
    });
  }

  getLevelClass(quantity: number): string {
    if (quantity <= 5) return 'text-danger fw-bold'; // 🔴 red
    if (quantity <= 10) return 'text-warning fw-bold'; // 🟡 orange
    return 'text-success fw-bold'; // 🟢 green
  }

  get chartData() {
  return {
    labels: this.medicationLevels.map(m => m.medicationName),
    datasets: [{
      data: this.medicationLevels.map(m => m.quantityAvailable),
      label: 'Quantity Available',
      backgroundColor: this.medicationLevels.map(m =>
        m.quantityAvailable <= 5 ? 'red' :
        m.quantityAvailable <= 10 ? 'orange' : 'green'
      )
    }]
  };
}

}
