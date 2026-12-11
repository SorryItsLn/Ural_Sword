import { Component, input } from '@angular/core';

@Component({
  selector: 'app-ticket-button',
  styleUrl: './ticket-button.scss',
  template: `<a class="ticket" [class.ticket--plain]="shape() === 'plain'" [href]="href()">
    {{ label() }}
  </a>`,
})
export class TicketButton {
  readonly href = input('#tickets');
  readonly label = input('Купить билет');
  readonly shape = input<'ticket' | 'plain'>('ticket');
}
