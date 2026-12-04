import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgbCollapse, NgbDropdown, NgbDropdownItem, NgbDropdownMenu, NgbDropdownToggle } from '@ng-bootstrap/ng-bootstrap';
import { TranslateDirective, TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-navbar',
  imports: [
    RouterLink,
    RouterLinkActive,
    NgbCollapse,
    NgbDropdown,
    NgbDropdownToggle,
    NgbDropdownMenu,
    NgbDropdownItem,
    TranslateDirective,
    TranslatePipe,
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  private readonly translate = inject(TranslateService);

  readonly links = [
    { title: 's1_header', fragment: '1' },
    { title: 's2_header', fragment: '2' },
    { title: 's3_header', fragment: '3' },
    { title: 's4_header', fragment: '4' },
    { title: 's5_header', fragment: '5' },
    { title: 's6_header', fragment: '6' },
  ];

  readonly languages = ['de', 'it'];

  readonly isNavbarCollapsed = signal(true);

  toggleNavbarCollapsed(): void {
    this.isNavbarCollapsed.update((collapsed) => !collapsed);
  }

  changeLanguage(culture: string) {
    this.translate.use(culture);
  }
}
