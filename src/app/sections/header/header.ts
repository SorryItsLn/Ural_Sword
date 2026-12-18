import { Component, signal } from '@angular/core';

import { TicketButton } from '../../shared/ticket-button/ticket-button';

@Component({
  selector: 'app-header',
  imports: [TicketButton],
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  protected readonly links = [
    { href: '#about', label: 'О турнире' },
    { href: '#nominations', label: 'Номинации' },
    { href: '#program', label: 'Расписание' },
    { href: '#gallery', label: 'Галерея' },
    { href: '#place', label: 'Место' },
  ];

  protected readonly cta = { href: '#tickets', label: 'Купить билет' };

  protected readonly secondary = {
    href: 'https://docs.google.com/forms/d/e/1FAIpQLSeo-eRcA3H_4mN-IoxHAU30xlgvlq-4jduBkTKhRyMT1LPrrw/viewform?usp=send_form',
    label: 'Регистрация',
  };

  protected readonly isMenuOpen = signal(false);

  protected toggleMenu(): void {
    this.isMenuOpen.update((isOpen) => !isOpen);
  }

  protected closeMenu(): void {
    this.isMenuOpen.set(false);
  }
}
