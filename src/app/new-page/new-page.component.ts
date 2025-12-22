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

  pageTitle: string = 'Contact Us';
  contactInfo = {
    phone: '123-456-7890',
    email: 'contact@example.com',
    address: '123 Main St, Anytown USA'
  };
  message: string = '';
  private routeSubscription: Subscription | undefined;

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