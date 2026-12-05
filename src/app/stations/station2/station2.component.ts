import { Component } from '@angular/core';
import { TranslateDirective } from '@ngx-translate/core';
import { StationPageComponent } from '../../station-page/station-page.component';
import { TimelineComponent, TimelineEntry } from '../../timeline/timeline.component';

const img = (name: string) => `assets/images/stage2/${name}`;

@Component({
  selector: 'app-station2',
  imports: [StationPageComponent, TranslateDirective, TimelineComponent],
  templateUrl: './station2.component.html',
  styleUrl: './station2.component.scss',
})
export class Station2Component {
  readonly chronicle: TimelineEntry[] = [
    { title: '1821', text: 'history_1821' },
    { title: '1832', text: 'history_1832' },
    { title: '1837', text: 'history_1837' },
    { title: '1838', text: 'history_1838' },
    { title: '1877', text: 'history_1877', image: img('1877-scaled.jpg') },
    { title: '1885', text: 'history_1885', image: img('1885-scaled.jpg') },
    { title: '1886', text: 'history_1886', image: img('ZillertalerTracht-scaled.jpg') },
    { title: '1907', text: 'history_1907' },
    { title: '1912', text: 'history_1912' },
    { title: '1914–1918', text: 'history_1914-1918' },
    { title: '1920–1929', text: 'history_1920', image: img('1926-scaled.jpg') },
    { title: '1939–1945', text: 'history_1939-1945', image: img('1944-scaled.jpg') },
    { title: '1947', text: 'history_1947' },
    { title: '1948', text: 'history_1948' },
    { title: '1950', text: 'history_1950' },
    { title: '1955', text: 'history_1955' },
    { title: '1957', text: 'history_1957' },
    { title: '1963', text: 'history_1963' },
    { title: '1966', text: 'history_1966', image: img('1966-scaled.jpg') },
    { title: '1971', text: 'history_1971' },
    { title: '1977', text: 'history_1977' },
    { title: '1985', text: 'history_1985' },
    { title: '1986', text: 'history_1986' },
    { title: '1987', text: 'history_1987' },
    { title: '1996', text: 'history_1996' },
    { title: '1996', text: 'history_1996_1' },
    { title: '1997', text: 'history_1997' },
    { title: '2001', text: 'history_2001', image: img('2001-scaled.jpg') },
    { title: '2004', text: 'history_2004' },
    { title: '2007', text: 'history_2007' },
    { title: '2014', text: 'history_2014' },
    { title: '2019', text: 'history_2019' },
    { title: '2020', text: 'history_2020', image: img('2020-scaled.jpg') },
  ];
}
