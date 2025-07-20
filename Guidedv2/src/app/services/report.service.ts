import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReportService {
 private apiUrl = 'https://localhost:7053/api/Medication/report/inventory/pdf';

  constructor(private http: HttpClient) {}

  downloadMedicationPdf(filterType: string = '') {
    return this.http.post(this.apiUrl, {
      filterMedicationType: filterType,
      viewFormat: 'PDF'
    }, { responseType: 'blob' });
  }

  getResourceManagementReportData(): Observable<any> {
  return this.http.get('https://localhost:7053/api/Report/resource-management');
}

}
