import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css'],
  standalone: false
})
export class ContactComponent {
  contactForm: FormGroup;

  constructor(private fb: FormBuilder, private snackBar: MatSnackBar) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      message: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      // Simulate sending the form data (replace with actual API call)
      console.log('Form submitted:', this.contactForm.value);

      // Display a success message
      this.snackBar.open('Message sent successfully!', 'Close', {
        duration: 3000,
      });

      // Reset the form
      this.contactForm.reset();
    } else {
      // Display an error message
      this.snackBar.open('Please fill out all required fields correctly.', 'Close', {
        duration: 3000,
      });

      // Mark all fields as touched to trigger validation messages
      Object.keys(this.contactForm.controls).forEach(key => {
        this.contactForm.get(key)?.markAsTouched();
      });
    }
  }
}