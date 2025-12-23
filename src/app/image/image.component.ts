import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-image',
  template: `
    <img *ngIf="imageUrl" [src]="imageUrl" [alt]="altText" (error)="handleImageError()" [style.maxWidth.px]="maxWidth" [style.maxHeight.px]="maxHeight">
    <div *ngIf="imageError">
      <p>Failed to load image.</p>
    </div>
  `,
  styleUrls: ['./image.component.css']
})
export class ImageComponent implements OnChanges {
  @Input() imageUrl: string | undefined;
  @Input() altText: string = 'Image';
  @Input() maxWidth: number | undefined;
  @Input() maxHeight: number | undefined;

  imageError: boolean = false;

  constructor() { }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['imageUrl'] && changes['imageUrl'].currentValue !== changes['imageUrl'].previousValue) {
      this.imageError = false; // Reset error flag when imageUrl changes
    }
  }

  handleImageError(): void {
    this.imageError = true;
  }
}