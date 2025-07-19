import { Component, OnInit } from '@angular/core';
import { Routine } from '../../models/guardian';
import { GuardianService } from '../../services/guardian.service';
import Swal from 'sweetalert2';



@Component({
  selector: 'app-learner-routine',
  standalone: false,
  templateUrl: './learner-routine.component.html',
  styleUrl: './learner-routine.component.scss'
})
export class LearnerRoutineComponent implements OnInit {
  routine: Routine | null = null;
  learnerId: string = '';

  constructor(private guardianService: GuardianService) {}

  ngOnInit(): void {
    const storedLearner = localStorage.getItem('loggedlearner');
    if (storedLearner) {
      const learner = JSON.parse(storedLearner);
      this.learnerId = learner.learnerId;
      this.loadRoutine();
    }
  }

  loadRoutine() {
  this.guardianService.getRoutineByLearnerId(this.learnerId).subscribe({
    next: (routineData) => {
      this.routine = routineData;
    },
    error: () => {
      this.routine = null;
      Swal.fire({
        title: 'No Routine Assigned',
        text: 'This learner does not have a routine assigned yet.',
        icon: 'info',
        confirmButtonText: 'OK'
      });
    }
  });
}

}