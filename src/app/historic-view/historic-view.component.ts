import { Component, input } from '@angular/core';

@Component({
  selector: 'app-historic-view',
  templateUrl: './historic-view.component.html',
  styleUrl: './historic-view.component.scss',
})
export class HistoricViewComponent {
  readonly title = input<string>();
  readonly historicEntries = input<IHistoryEntry[]>();
}

export interface IImage {
  url: string;
  caption?: string;
}

export interface IHistoryEntry {
  from?: number;
  to?: number;
  title: string;
  body?: string;
  image?: IImage;
}
