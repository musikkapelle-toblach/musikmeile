import { Component } from '@angular/core';
import { TranslateDirective } from '@ngx-translate/core';

import { BlockquoteComponent } from '../../blockquote/blockquote.component';
import { NgbCarousel, NgbSlide } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-station6',
  imports: [TranslateDirective, BlockquoteComponent, NgbCarousel, NgbSlide],
  templateUrl: './station6.component.html',
  styleUrl: './station6.component.scss'
})
export class Station6Component {
}
