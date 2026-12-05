import { Component } from '@angular/core';
import { StationPageComponent } from '../../station-page/station-page.component';
import { TranslateDirective, TranslatePipe } from '@ngx-translate/core';
import { ImageViewComponent } from '../../image-view/image-view.component';
import { GalleryComponent, GalleryImage } from '../../gallery/gallery.component';

@Component({
  selector: 'app-station5',
  imports: [
    StationPageComponent,
    TranslateDirective,
    TranslatePipe,
    ImageViewComponent,
    GalleryComponent,
  ],
  templateUrl: './station5.component.html',
  styleUrl: './station5.component.scss',
})
export class Station5Component {
  gallery1: GalleryImage[] = [
    { src: 'assets/images/stage5/IMG_0425.JPG', caption: 's5_sh2_img1' },
    { src: 'assets/images/stage5/IMG_0403.JPG', caption: 's5_sh2_img2' },
    { src: 'assets/images/stage5/IMG_0471.JPG', caption: 's5_sh2_img3' },
    { src: 'assets/images/stage5/IMG_0496.JPG', caption: 's5_sh2_img4' },
  ];
}
