import { Component } from '@angular/core';
import { TranslateDirective, TranslatePipe } from '@ngx-translate/core';
import { ImageViewComponent } from '../../image-view/image-view.component';
import { NgbCarousel, NgbSlide } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-station5',
  imports: [TranslateDirective, TranslatePipe, ImageViewComponent, NgbCarousel, NgbSlide],
  templateUrl: './station5.component.html',
  styleUrl: './station5.component.scss'
})
export class Station5Component {
}
