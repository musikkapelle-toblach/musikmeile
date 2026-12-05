import { Component } from '@angular/core';
import { StationPageComponent } from '../../station-page/station-page.component';
import { TranslateDirective } from '@ngx-translate/core';

import { QuoteComponent } from '../../quote/quote.component';
import { GalleryComponent, GalleryImage } from '../../gallery/gallery.component';

@Component({
  selector: 'app-station6',
  imports: [StationPageComponent, TranslateDirective, QuoteComponent, GalleryComponent],
  templateUrl: './station6.component.html',
  styleUrl: './station6.component.scss'
})
export class Station6Component {

  gallery1: GalleryImage[] = [
    { src: 'assets/images/stage6/Ensemblespiel.jpg', caption: 's6_sh5_img1' },
    { src: 'assets/images/stage6/Instrumentvorstellung%202008.JPG', caption: 's6_sh5_img2' },
    { src: 'assets/images/stage6/Aufmarsch%20Juka%20Muehlbach%202009.JPG', caption: 's6_sh5_img3' },
    { src: 'assets/images/stage6/Blaeserklasse%202019%20(2).JPG', caption: 's6_sh5_img4' },
    { src: 'assets/images/stage6/Blaeserklasse%202019.JPG', caption: 's6_sh5_img5' },
  ];
}
