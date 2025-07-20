import { Component } from '@angular/core';
import { ReportService } from '../../services/report.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-report',
  standalone: false,
  templateUrl: './report.component.html',
  styleUrl: './report.component.scss'
})
export class ReportComponent {
selectedType: string = '';

  constructor(private reportService: ReportService, 
              private router: Router
  ) {}

   reportOptions = [
    //{ label: 'Generate Attendance Report', route: '/reports/attendance' },
    //{ label: 'Generate Learners Academic Progress Report', route: '/reports/academic-progress' },
    //{ label: 'Generate Physical Therapy Report', route: '/reports/physical-therapy' },
    //{ label: 'Generate Speech Therapy Report', route: '/reports/speech-therapy' },
    //{ label: 'Generate Occupational Therapy Report', route: '/reports/occupational-therapy' },
    //{ label: 'Generate Overall Learner Therapy progress Report', route: '/reports/therapy-summary' },
    //{ label: 'Generate Overall Learner Progress Report', route: '/reports/learner-summary' },
    { label: 'Generate Medication Report', route: '/reports/medication' },
    //{ label: 'Generate Maintenance Report', route: '/reports/maintenance' },
    { label: 'Generate Equipment Condition Report', route: '/reports/equipment-condition' },
    { label: 'Generate Resource Management Report', route: '/reports/reports/resource-management' }
  ];

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }

  downloadPdf() {
    this.reportService.downloadMedicationPdf(this.selectedType).subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `MedicationInventory_${new Date().toISOString()}.pdf`;
      link.click();
      window.URL.revokeObjectURL(url);
    });
  }
}