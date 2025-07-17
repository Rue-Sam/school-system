import { Component, OnInit } from '@angular/core';
import { Equipment } from '../../models/guardian';
import { EquipmentIssue } from '../../models/guardian';
import { GuardianService } from '../../services/guardian.service';


@Component({
  selector: 'app-equipmentissue',
  standalone: false,
  templateUrl: './equipmentissue.component.html',
  styleUrl: './equipmentissue.component.scss'
})
export class EquipmentissueComponent implements OnInit {
  equipmentList: Equipment[] = [];
  message: string = '';

  issue: EquipmentIssue = {
    equipmentId: 0,
    reportBy: '',
    description: ''
  };

  constructor(
    private guardianService: GuardianService,
   
  ) {}

  ngOnInit(): void {
    this.guardianService.getAllEquipment().subscribe(data => {
      this.equipmentList = data;
    });

    // Example of pulling guardian name from local storage
    const user = localStorage.getItem('loggedlearner');
    if (user) {
      const learner = JSON.parse(user);
      this.issue.reportBy = `${learner.firstName} ${learner.lastName}'s Guardian`;
    }
  }

  submitIssue(): void {
    this.guardianService.reportIssue(this.issue).subscribe({
      next: () => {
        this.message = 'Equipment issue submitted successfully.';
        this.issue.equipmentId = 0;
        this.issue.description = '';
      },
      error: () => {
        this.message = 'Failed to submit issue.';
      }
    });
  }
}