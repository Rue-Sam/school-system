import { Component, OnInit } from '@angular/core';
import { ReportService } from '../../../services/report.service';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Router } from '@angular/router';

@Component({
  selector: 'app-resource-management-report',
  standalone: false,
  templateUrl: './resource-management-report.component.html',
  styleUrl: './resource-management-report.component.scss'
})
export class ResourceManagementReportComponent implements OnInit {
  equipmentOrders: any[] = [];
  stockCounts: any[] = [];

  constructor(private reportService: ReportService, private router: Router) {}

  ngOnInit() {
    this.reportService.getResourceManagementReportData().subscribe(data => {
      this.equipmentOrders = data.orders;
      this.stockCounts = data.stockCounts;
    });
  }
  generatePdfReport() {
    this.reportService.getResourceManagementReportData().subscribe(data => {
      const doc = new jsPDF();

      doc.setFontSize(16);
      doc.text('Resource Management Report', 105, 15, { align: 'center' });

      // Equipment Orders Table
      doc.setFontSize(12);
      doc.text('Equipment Orders', 14, 30);

      autoTable(doc, {
        startY: 35,
        head: [['Order ID', 'Equipment', 'Supplier', 'Qty', 'Status', 'Order Date']],
        body: data.orders.map((o: any) => [
          o.orderId,
          o.equipmentName,
          o.supplierName,
          o.quantity,
          o.status,
          new Date(o.orderDate).toLocaleDateString()
        ])
      });

      // Stock Counts Table
      let afterOrdersY = (doc as any).lastAutoTable.finalY + 10;

      doc.text('Equipment Stock Counts', 14, afterOrdersY);

      autoTable(doc, {
        startY: afterOrdersY + 5,
        head: [['Equipment', 'Stock Count', 'Last Updated']],
        body: data.stockCounts.map((s: any) => [
          s.equipmentName,
          s.itemCount,
          new Date(s.lastUpdated).toLocaleDateString()
        ])
      });

      doc.save('ResourceManagementReport.pdf');
    });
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

