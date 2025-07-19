import { Component } from '@angular/core';
import { ReportService } from '../../services/report.service';

@Component({
  selector: 'app-report',
  standalone: false,
  templateUrl: './report.component.html',
  styleUrl: './report.component.scss'
})
export class ReportComponent {
selectedType: string = '';

  constructor(private reportService: ReportService) {}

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