import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { forkJoin, of } from 'rxjs';
import { catchError, concatMap, map } from 'rxjs/operators';
import { LearnerService } from '../../../services/learner.service';
import { CreateFullMedicalFileDto, MedicalFile, MedicalHistory,
  HospitalisationHistory, TherapyDiagnosis } from '../../../models/therapy';

@Component({
  selector: 'app-addfile',
  standalone: false,
  templateUrl: './addfile.component.html',
  styleUrl: './addfile.component.scss'
})
export class AddfileComponent implements OnInit {
  today = new Date().toISOString().split('T')[0];
 diagnosisOptions = Object.values(TherapyDiagnosis);
  learnerId!: string;
   // Bind your form fields here
   medicalAidScheme = '';
   history = {
     placeOfBirth: '',
     birthHistory: '',
     allergy: '',
     specialistSeen: '',
     physicalDevelopment: ''
   };
   hospitalisations: Array<{
     date: string;
     hospitalDiagnosis: string;
     description: string;
   }> = [
     { date: '', hospitalDiagnosis: '', description: '' }
   ];
   error = '';
 
 
   constructor(
     private route: ActivatedRoute,
     private router: Router,
     private learnerService: LearnerService
   ) {}
 
   ngOnInit() {
     this.learnerId = this.route.snapshot.paramMap.get('id') || '';
   }
 
 
 addHospitalisation() {
     this.hospitalisations.push({
       date: '',
       hospitalDiagnosis: '',
       description: ''
     });
   }
 
   removeHospitalisation(index: number) {
     this.hospitalisations.splice(index, 1);
   }
 
   submit() {
     // 1️⃣ Create file
     this.learnerService
       .createMedicalFile(this.learnerId, { medicalAidScheme: this.medicalAidScheme })
       .pipe(
         // 2️⃣ then create history
         concatMap((file: MedicalFile) =>
           this.learnerService
             .createMedicalHistory(this.learnerId, file.medicalFileId, this.history)
             .pipe(map((history: MedicalHistory) => ({ file, history })))
         ),
         // 3️⃣ then create all hospitalisations in parallel
         concatMap(({ file, history }) => {
           if (this.hospitalisations.length === 0) {
             return of({ file, history, hospitalisations: [] });
           }
           const calls = this.hospitalisations.map(h =>
             this.learnerService
               .createHospitalisation(
                 this.learnerId,
                 file.medicalFileId,
                 history.medicalHistoryId,
                 h
               )
               .pipe(catchError(() => of(null)))
           );
           return forkJoin(calls).pipe(
             map(results => ({
               file,
               history,
               hospitalisations: results.filter(r => r !== null) as HospitalisationHistory[]
             }))
           );
         })
       )
       .subscribe({
         next: ({ file, history, hospitalisations }) => {
           alert(
             `Created File #${file.medicalFileId}, History #${history.medicalHistoryId}, ` +
               `${hospitalisations.length} hospitalisation(s).`
           );
           this.router.navigate([`/admin/learners/${this.learnerId}/file`]);
         },
         error: err => {
           console.error(err);
           this.error = 'Failed to create medical file.';
         }
       });
   }
   cancel() {
     this.router.navigate([`/admin/learners/${this.learnerId}`]);
   }
 }