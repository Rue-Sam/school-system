import { Component, OnInit } from '@angular/core';
import { Archive } from '../../models/archive';
import { ArchiveService } from '../../services/archive.service';

@Component({
  selector: 'app-archive',
  standalone: false,
  templateUrl: './archive.component.html',
  styleUrl: './archive.component.scss'
})
export class ArchiveComponent implements OnInit {
  archives: Archive[] = [];
  activeTab: 'all' | 'learners' | 'employees' = 'all';

  constructor(private archiveService: ArchiveService) {}

  ngOnInit(): void {
    this.loadArchives('all');
  }

  loadArchives(tab: 'all' | 'learners' | 'employees') {
    this.activeTab = tab;
    switch (tab) {
      case 'learners':
        this.archiveService.getLearnerArchives().subscribe(data => this.archives = data);
        break;
      case 'employees':
        this.archiveService.getEmployeeArchives().subscribe(data => this.archives = data);
        break;
      default:
        this.archiveService.getAllArchives().subscribe(data => this.archives = data);
    }
  }

  confirmDelete(userId: string) {
    if (confirm("Are you sure you want to delete this archive?")) {
      this.archiveService.deleteArchive(userId).subscribe(() => {
        this.loadArchives(this.activeTab);
      });
    }
  }
}