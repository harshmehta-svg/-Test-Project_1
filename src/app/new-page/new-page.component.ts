import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-new-page',
  templateUrl: './new-page.component.html',
  styleUrls: ['./new-page.component.css'],
  standalone: false
})
export class NewPageComponent implements OnInit, OnDestroy {

  pageTitle: string = 'About Us';
  message: string = '';
  private routeSubscription: Subscription | undefined;
  companyName: string = 'Acme Corp';
  missionStatement: string = 'To provide innovative solutions and exceptional service to our customers.';
  teamMembers: { name: string, title: string }[] = [
    { name: 'John Doe', title: 'CEO' },
    { name: 'Jane Smith', title: 'CTO' },
    { name: 'Peter Jones', title: 'Marketing Director' }
  ];
  contactEmail: string = 'info@example.com';
  contactPhone: string = '555-123-4567';

  constructor(private route: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    this.routeSubscription = this.route.queryParams.subscribe(params => {
      if (params['message']) {
        this.message = params['message'];
      }
    });
  }

  ngOnDestroy(): void {
    if (this.routeSubscription) {
      this.routeSubscription.unsubscribe();
    }
  }

  goBack(): void {
    this.router.navigate(['/']);
  }

  performAction(): void {
    this.message = 'Action performed successfully!';
  }

}