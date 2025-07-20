import { Component } from '@angular/core';

@Component({
  selector: 'app-con-notes',
  standalone: false,
  templateUrl: './con-notes.component.html',
  styleUrl: './con-notes.component.scss'
})
export class ConNotesComponent {
  consultation: any;

  onSubmit() {
    // TODO: Implement form submission logic here
    console.log('Form submitted', this.consultation);
  }
}
