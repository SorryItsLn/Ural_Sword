import { Component } from '@angular/core';

import { TicketButton } from '../../shared/ticket-button/ticket-button';

@Component({
  selector: 'app-tickets',
  imports: [TicketButton],
  styleUrl: './tickets.scss',
  templateUrl: './tickets.html',
})
export class Tickets {
  protected readonly tickets = [
    { title: 'Детский', age: '7–14 лет', priceFrom: 250, priceTo: 450 },
    { title: 'Студенты', age: '14–17 лет', priceFrom: 350, priceTo: 550 },
    { title: 'Взрослый', age: '18+', priceFrom: 550, priceTo: 800 },
    {
      title: 'Льготный',
      age: 'пенсионеры, инвалиды, ветераны боевых действий',
      free: true,
    },
  ];
}
