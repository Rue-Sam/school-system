import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd, ActivatedRoute } from '@angular/router';

interface NavItem {
  route: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'admin-layout',
  standalone: false,
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})


export class LayoutComponent implements OnInit {
  activeRoute: string; // Set the default active route
  userRole: string = 'role';
  userName: string = 'Username';
  sidebarOpen = false;

  navItems: NavItem[] = [
    { route: 'dashboard', label: 'Dashboard', icon: 'fa fa-tachometer-alt' },
    { route: 'learners', label: 'Learners', icon: 'fa-solid fa-user-graduate' },
    { route: 'employees', label: 'Employees', icon: 'fa-solid fa-user-tie' },
    //{ route: 'schedules', label: 'Schedules', icon: 'fa fa-calendar-week' },
     { route: 'equipment', label: 'Equipment', icon: 'fa-solid fa-crutch' },
    { route: 'medication', label: 'Medication', icon: 'fa-solid fa-pills' },
    { route: 'therapy', label: 'Therapy', icon: 'fa-solid fa-crutch' },
    { route: 'academic', label: 'Academic', icon: 'fa-solid fa-route' },
    //{ route: 'archives', label: 'Archives', icon: 'fa-solid fa-box-archive' },
    //{ route: 'reports', label: 'Reports', icon: 'fa-solid fa-chart-gantt' }
  ];

  notificationCount = 2;
  notifications = [
    {
      date: 'March 12, 2025',
      text: 'A new monthly report is ready to download!'
    },
    {
      date: 'June 2, 2025',
      text: 'New maintanence request!'
    }
  ];

  constructor(
    private router: Router,
    private route: ActivatedRoute // Inject ActivatedRoute
  ) {
    const url = this.router.url.replace('/admin/', '').split('/')[0];
    const found = this.navItems.find(item => url.startsWith(item.route));
    this.activeRoute = found ? found.route : 'dashboard';
  }

  ngOnInit() {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        const url = this.router.url.replace('/admin/', '').split('/')[0];
        const found = this.navItems.find(item => url.startsWith(item.route));
        if (found) this.activeRoute = found.route;
      }
      const userString = localStorage.getItem('loggedemployee');
      if (userString) {
        const user: any = JSON.parse(userString);
        this.userName = user.firstName;
        this.userRole = user.userRoles?.[0]?.role?.roleName || '';
      }
    });
  }

  navigateTo(route: string) {
    this.activeRoute = route;
    this.router.navigate([route], { relativeTo: this.route });
  }

  // For curved highlight
  isAboveActive(route: string): boolean {
    const idx = this.navItems.findIndex(i => i.route === route);
    const activeIdx = this.navItems.findIndex(i => i.route === this.activeRoute);
    return idx === activeIdx - 1;
  }
  isBelowActive(route: string): boolean {
    const idx = this.navItems.findIndex(i => i.route === route);
    const activeIdx = this.navItems.findIndex(i => i.route === this.activeRoute);
    return idx === activeIdx + 1;
  }

  getPageTitle(): string {
    const found = this.navItems.find(i => i.route === this.activeRoute);
    return found ? found.label : 'Dashboard';
  }

  logout(): void {
  localStorage.removeItem('loggedemployee');
  localStorage.removeItem('jwt');
  localStorage.removeItem('user');
  localStorage.removeItem('token');
    this.router.navigate(['home']);
  }
}
