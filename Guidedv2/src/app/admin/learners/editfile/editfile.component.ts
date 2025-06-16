import { Component, OnInit } from '@angular/core';
import { forkJoin, of } from 'rxjs';
import { concatMap, map } from 'rxjs/operators';
import { ActivatedRoute, Router } from '@angular/router';
import { LearnerService } from '../../../services/learner.service';
import { MedicalFile, MedicalHistory, HospitalisationHistory, TherapyDiagnosis } from '../../../models/therapy';

@Component({
  selector: 'app-editfile',
  standalone: false,
  templateUrl: './editfile.component.html',
  styleUrl: './editfile.component.scss'
})
export class EditfileComponent implements OnInit{
  today = new Date().toISOString().split('T')[0];
   diagnosisOptions = Object.values(TherapyDiagnosis);
  learnerId!: string;
    file?: MedicalFile;
    history?: MedicalHistory;
    hospitalisations: HospitalisationHistory[] = [];
    error = '';
  
    // form models
    medicalAidScheme = '';
    historyDto = {
      placeOfBirth: '',
      birthHistory: '',
      allergy: '',
      specialistSeen: '',
      physicalDevelopment: ''
    };
    constructor(
      private route: ActivatedRoute,
      private svc: LearnerService,
      private router: Router
    ) {}
  
    ngOnInit() {
      this.learnerId = this.route.snapshot.paramMap.get('id')!;
      this.loadAll();
    }
  
    private loadAll() {
      this.svc.getMedicalFile(this.learnerId).subscribe({
        next: file => {
          this.file = file;
          this.medicalAidScheme = file.medicalAidScheme;
          this.loadHistory(file.medicalFileId);
        },
        error: () => this.error = 'Unable to load medical file.'
      });
    }
  
    private loadHistory(fileId: number) {
      this.svc.getHistory(this.learnerId, fileId).subscribe({
        next: h => {
          this.history = h;
          this.historyDto = {
            placeOfBirth: h.placeOfBirth,
            birthHistory: h.birthHistory,
            allergy:      h.allergy,
            specialistSeen:  h.specialistSeen,
            physicalDevelopment: h.physicalDevelopment
          };
          this.loadHospitalisations(fileId, h.medicalHistoryId);
        },
        error: () => this.error = 'Unable to load medical history.'
      });
    }
  
    private loadHospitalisations(fileId: number, historyId: number) {
      this.svc.getHospitalisations(this.learnerId, fileId, historyId)
        .subscribe({
          next: hs => this.hospitalisations = hs,
          error: () => this.error = 'Unable to load hospitalisations.'
        });
    }
  
    addHospitalisation() {
      this.hospitalisations.push({
        id: 0,
        date: '',
        hospitalDiagnosis: '',
        description: '',
        medicalHistoryId: this.history!.medicalHistoryId
      });
    }
  
    removeHospitalisation(i: number) {
      this.hospitalisations.splice(i, 1);
    }
  
    submit() {
      if (!this.file || !this.history) return;
  
      const fileId    = this.file.medicalFileId;
      const historyId = this.history.medicalHistoryId;
  
      // 1) update file
      this.svc.updateMedicalFile(this.learnerId, fileId, { medicalAidScheme: this.medicalAidScheme })
        .pipe(
          // 2) then update history
          concatMap(() => this.svc.updateMedicalHistory(
            this.learnerId,
            fileId,
            this.historyDto
          )),
          // 3) then update/create each hospitalisation
          concatMap(() => {
            const calls = this.hospitalisations.map(h => {
              const dto = {
                date: h.date,
                hospitalDiagnosis: h.hospitalDiagnosis,
                description: h.description
              };
              if (h.id && h.id > 0) {
                // existing → PUT
                return this.svc.updateHospitalisation(
                  this.learnerId,
                  fileId,
                  historyId,
                  h.id,
                  dto
                );
              } else {
                // brand-new → POST
                return this.svc.createHospitalisation(
                  this.learnerId,
                  fileId,
                  historyId,
                  dto
                ).pipe(
                  map(newH => {
                    h.id = newH.id;
                    return;
                  })
                );
              }
            });
            return calls.length ? forkJoin(calls) : of([]);
          })
        )
        .subscribe({
          next: () => {
            alert('Medical file updated successfully');
            this.router.navigate([`/admin/learners/${this.learnerId}/file`]);
          },
          error: err => {
            console.error(err);
            this.error = 'Update failed';
          }
        });
    }
  
    cancel() {
      this.router.navigate([`/admin/learners/${this.learnerId}/file`]);
    }
  }
  