import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LearnerService } from '../../../services/learner.service';
import { MedicalFile,MedicalHistory,HospitalisationHistory,MedicalFileAttachment } from '../../../models/therapy';
import { from } from 'rxjs';

@Component({
  selector: 'app-file',
  standalone: false,
  templateUrl: './file.component.html',
  styleUrl: './file.component.scss'
})
export class FileComponent implements OnInit {
learnerId!: string;
  file?: MedicalFile;
  history?: MedicalHistory;
  hospitalisations: HospitalisationHistory[] = [];
  attachments: MedicalFileAttachment[] = [];
  error = '';
constructor(
    private route: ActivatedRoute,
    private svc: LearnerService,
    private router: Router
  ) {}

  ngOnInit() {
    this.learnerId = this.route.snapshot.paramMap.get('id')!;
    this.loadFile();
  }

  private loadFile() {
    this.svc.getMedicalFile(this.learnerId).subscribe({
      next: f => {
        this.file = f;
        this.loadHistory();
        this.loadAttachments();
      },
      error: () => this.error = 'No medical file found for this learner.'
    });
  }

  private loadHistory() {
    if (!this.file) return;
    this.svc.getHistory(this.learnerId, this.file.medicalFileId)
      .subscribe({
        next: h => {
          this.history = h;
          this.loadHospitalisations();
        },
        error: () => {
          // no history
        }
      });
  }

  private loadHospitalisations() {
    if (!this.file || !this.history) return;
    this.svc.getHospitalisations(
      this.learnerId,
      this.file.medicalFileId,
      this.history.medicalHistoryId
    ).subscribe(hs => this.hospitalisations = hs);
  }

  private loadAttachments() {
    if (!this.file) return;
    this.svc.getAttachments(this.learnerId, this.file.medicalFileId)
      .subscribe(at => this.attachments = at);
  }

  goToAdd() {
    this.router.navigate(['/admin/learners', this.learnerId, 'file', 'add']);
  }

  goBack() {
    this.router.navigate(['/admin/learners']);
  }

  goToEdit() {
  
    this.router.navigate([
      '/admin/learners',
      this.learnerId,
      'file',
      'edit'
    ]);
  }
}
