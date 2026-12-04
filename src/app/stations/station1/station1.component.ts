import { Component } from '@angular/core';
import { TranslateDirective, TranslatePipe } from '@ngx-translate/core';
import { ImageViewComponent } from '../../image-view/image-view.component';

@Component({
  selector: 'app-station1',
  imports: [TranslateDirective, TranslatePipe, ImageViewComponent],
  templateUrl: './station1.component.html',
  styleUrl: './station1.component.scss'
})
export class Station1Component {
}
