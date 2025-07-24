import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReportService {
 private apiUrl = 'http://192.168.0.164:5000/api/Medication/report/inventory/pdf';

  constructor(private http: HttpClient) {}

  downloadMedicationPdf(filterType: string = '') {
    return this.http.post(this.apiUrl, {
      filterMedicationType: filterType,
      viewFormat: 'PDF'
    }, { responseType: 'blob' });
  }

  getResourceManagementReportData(): Observable<any> {
  return this.http.get('http://192.168.0.164:5000/api/Report/resource-management');
}

}
