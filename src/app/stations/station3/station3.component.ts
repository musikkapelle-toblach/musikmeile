import { Component } from '@angular/core';
import { TranslateDirective, TranslatePipe } from '@ngx-translate/core';
import { ImageViewComponent } from '../../image-view/image-view.component';
import { HistoricViewComponent, IHistoryEntry } from '../../historic-view/historic-view.component';
import { NgbCarousel, NgbSlide } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-station3',
  imports: [TranslateDirective, TranslatePipe, ImageViewComponent, HistoricViewComponent, NgbCarousel, NgbSlide],
  templateUrl: './station3.component.html',
  styleUrl: './station3.component.scss'
})
export class Station3Component {
  obmaenner: IHistoryEntry[] = [
    {title: 'Franz Strobl', from: 1947, to: 1962},
    {title: 'Franz Troger', from: 1963, to: 1968},
    {title: 'Franz Strobl', from: 1969, to: 1975},
    {title: 'Andreas Walder', from: 1975, to: 1987},
    {title: 'Karl Stoll', from: 1988, to: 1996},
    {title: 'Felix Steinwandter', from: 1997, to: 2006},
    {title: 'Hermann Rienzner', from: 2006, to: 2015},
    {title: 'Stefan Taschler', from: 2016, to: undefined},
  ];

}
