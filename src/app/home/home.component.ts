import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { SteleComponent } from '../stele/stele.component';
import { KEY_YEARS, paddedNr, STATIONS, stationKeys, walkingRouteUrl } from '../stations/stations';

/** The cover of the magazine: jubilee logo, chronicle slider, the six Stations, the map and the Stele positions. */
@Component({
  selector: 'app-home',
  imports: [RouterLink, TranslatePipe, SteleComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  protected readonly stations = STATIONS.map((s) => ({
    ...s,
    keys: stationKeys(s.nr),
    paddedNr: paddedNr(s.nr),
  }));
  protected readonly years = KEY_YEARS;
  protected readonly yearIdx = signal(0);
  protected readonly entry = computed(() => {
    const y = KEY_YEARS[this.yearIdx()];
    return { ...y, station: this.stations[y.station - 1] };
  });
  protected readonly routeUrl = walkingRouteUrl();

  protected selectYear(i: number) {
    this.yearIdx.set(Math.max(0, Math.min(KEY_YEARS.length - 1, i)));
  }
}
