import { Component } from '@angular/core';
import { StationPageComponent } from '../../station-page/station-page.component';
import { TranslateDirective, TranslatePipe } from '@ngx-translate/core';
import { ImageViewComponent } from '../../image-view/image-view.component';

@Component({
  selector: 'app-station1',
  imports: [StationPageComponent, TranslateDirective, TranslatePipe, ImageViewComponent],
  templateUrl: './station1.component.html',
  styleUrl: './station1.component.scss',
})
export class Station1Component {}
