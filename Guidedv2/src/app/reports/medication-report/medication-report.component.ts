import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Router } from '@angular/router';


@Component({
  selector: 'app-medication-report',
  standalone: false,
  templateUrl: './medication-report.component.html',
  styleUrl: './medication-report.component.scss'
})
export class MedicationReportComponent implements OnInit {
  medications: any[] = [];
  selectedType: string = 'All';
  types: string[] = ['All', 'Tablet', 'Capsule', 'Injection'];

  constructor(private http: HttpClient,
              private router: Router
  ) {}

  ngOnInit(): void {
    this.loadReport();
  }

  loadReport(): void {
    const query = this.selectedType !== 'All' ? `?type=${this.selectedType}` : '';
    this.http.get<any[]>(`https://localhost:7053/api/Report/reports/medication${query}`).subscribe(data => {
      this.medications = data;
    });
  }

  exportToPDF(): void {
    const doc = new jsPDF();
    doc.text('Medication Report', 14, 16);
    autoTable(doc, {
      startY: 22,
      head: [['Name', 'Type', 'Quantity']],
      body: this.medications.map(m => [m.medicationName, m.medicationType, m.quantity]),
    });
    doc.save('medication-report.pdf');
  }

 navigateToDashboard() {
  const employeeString = localStorage.getItem('loggedemployee');
  const learnerString = localStorage.getItem('loggedlearner');

  if (employeeString) {
    const user = JSON.parse(employeeString);
    const role = user.userRoles?.[0]?.role?.roleName?.trim();

    switch (role) {
      case 'Admin':
        this.router.navigate(['/admin/dashboard']);
        break;
      case 'Nurse':
        this.router.navigate(['/nurse/dashboard']);
        break;
      case 'Guardian':
        this.router.navigate(['/guardian/dashboard']);
        break;
      case 'Therapist':
        this.router.navigate(['/therapist/dashboard']);
        break;
      case 'Teacher':
        this.router.navigate(['/teacher/dashboard']);
        break;
      case 'Maintenance':
        this.router.navigate(['/maintenance/dashboard']);
        break;
      default:
        console.warn('Unrecognized employee role:', role);
        this.router.navigate(['/home']);
    }
  } else if (learnerString) {
    this.router.navigate(['/learner/dashboard']);
  } else {
    this.router.navigate(['/home']);
  }
}


}
