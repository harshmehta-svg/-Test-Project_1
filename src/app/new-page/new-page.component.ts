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

  pageTitle: string = 'New Page';
  message: string = '';
  private routeSubscription: Subscription | undefined;

  constructor(private route: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    // Example: Retrieve data from route parameters (if any)
    this.routeSubscription = this.route.queryParams.subscribe(params => {
      if (params['message']) {
        this.message = params['message'];
      }
    });
  }

  ngOnDestroy(): void {
    // Unsubscribe to prevent memory leaks
    if (this.routeSubscription) {
      this.routeSubscription.unsubscribe();
    }
  }

  // Example: Navigate back to the previous page
  goBack(): void {
    this.router.navigate(['/']); // Navigate to the root route
  }

  // Example: Perform an action and display a message
  performAction(): void {
    this.message = 'Action performed successfully!';
  }

}