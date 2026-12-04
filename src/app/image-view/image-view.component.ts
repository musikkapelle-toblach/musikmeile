import { Component, input } from '@angular/core';

@Component({
  selector: 'app-image-view',
  templateUrl: './image-view.component.html',
  styleUrl: './image-view.component.scss',
})
export class ImageViewComponent {
  readonly src = input.required<string>();
  readonly caption = input<string>();
}
