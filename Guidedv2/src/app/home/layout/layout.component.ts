import { Component, HostListener } from '@angular/core';
import { Router} from '@angular/router';

@Component({
  selector: 'home-layout',
  standalone: false,
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})
export class LayoutComponent {
isScrolled = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 30; // adjust scroll threshold as needed
  }
}
