import { Component } from '@angular/core';
import { StationPageComponent } from '../../station-page/station-page.component';
import { TranslateDirective, TranslatePipe } from '@ngx-translate/core';
import { ImageViewComponent } from '../../image-view/image-view.component';
import { TimelineComponent, TimelineEntry } from '../../timeline/timeline.component';
import { FunctionCardsComponent, Office } from '../../function-cards/function-cards.component';
import { GalleryComponent, GalleryImage } from '../../gallery/gallery.component';

@Component({
  selector: 'app-station3',
  imports: [
    StationPageComponent,
    TranslateDirective,
    TranslatePipe,
    ImageViewComponent,
    TimelineComponent,
    GalleryComponent,
    FunctionCardsComponent,
  ],
  templateUrl: './station3.component.html',
  styleUrl: './station3.component.scss',
})
export class Station3Component {
  /** "organisatorisch": the committee, led by the Obmann/Obfrau. */
  committee: Office[] = [
    { key: 's3_sh4_td1', icon: 'people' },
    { key: 's3_sh4_td2', icon: 'deputy' },
    { key: 's3_sh4_td3', icon: 'coins' },
    { key: 's3_sh4_td4', icon: 'minutes' },
    { key: 's3_sh4_td5', icon: 'sprout' },
    { key: 's3_sh4_td6', icon: 'megaphone' },
    { key: 's3_sh4_td7', icon: 'flag' },
  ];

  /** "vielseitig": music and the other offices, led by the Kapellmeister/in. */
  musicAndMore: Office[] = [
    { key: 's3_sh4_td8', icon: 'music' },
    { key: 's3_sh4_td9', icon: 'note' },
    { key: 's3_sh4_td10', icon: 'wrench' },
    { key: 's3_sh4_td11', icon: 'shirt' },
    { key: 's3_sh4_td12', icon: 'book' },
    { key: 's3_sh4_td13', icon: 'box' },
    { key: 's3_sh4_td14', icon: 'history' },
  ];

  obmaenner: TimelineEntry[] = [
    { title: 'Franz Strobl', from: 1947, to: 1962 },
    { title: 'Franz Troger', from: 1963, to: 1968 },
    { title: 'Franz Strobl', from: 1969, to: 1975 },
    { title: 'Andreas Walder', from: 1975, to: 1987 },
    { title: 'Karl Stoll', from: 1988, to: 1996 },
    { title: 'Felix Steinwandter', from: 1997, to: 2006 },
    { title: 'Hermann Rienzner', from: 2006, to: 2015 },
    { title: 'Stefan Taschler', from: 2016, to: undefined },
  ];
  gallery1: GalleryImage[] = [
    { src: 'assets/images/stage3/religioes/Kriegerfriedhof.JPG', caption: 's3_sh5_img1' },
    { src: 'assets/images/stage3/religioes/Jaegermesse.JPG', caption: 's3_sh5_img2' },
    { src: 'assets/images/stage3/religioes/1982%20-%20Prozession01V.jpg', caption: 's3_sh5_img3' },
    { src: 'assets/images/stage3/religioes/Bergmesse%20Plaetz.JPG', caption: 's3_sh5_img4' },
    { src: 'assets/images/stage3/religioes/Erstkommunion%20194041v.jpg', caption: 's3_sh5_img5' },
    { src: 'assets/images/stage3/religioes/Floriani%20besser.JPG', caption: 's3_sh5_img6' },
    { src: 'assets/images/stage3/religioes/Trauermusik%20196610.jpg', caption: 's3_sh5_img7' },
  ];

  gallery2: GalleryImage[] = [
    { src: 'assets/images/stage3/Rodelrennen%201980er%20Jahre.JPG', caption: 's3_sh6_img1' },
    { src: 'assets/images/stage3/20190404_230654.jpg', caption: 's3_sh6_img3' },
    { src: 'assets/images/stage3/Wattturnier%202014.JPG', caption: 's3_sh6_img4' },
  ];
}
