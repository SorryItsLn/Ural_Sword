import { Component, input } from '@angular/core';

@Component({
  selector: 'app-ticket-button',
  styleUrl: './ticket-button.scss',
  template: `<a
    class="ticket"
    [class.ticket--plain]="shape() === 'plain'"
    data-tc-event="6ae1c5337f99bc9b80c65ea5"
    data-tc-token="eyJhbGciOiJIUzI1NiIsImlzcyI6InRpY2tldHNjbG91ZC5ydSIsInR5cCI6IkpXVCJ9.eyJwIjoiNmFlMWMzYjIzNzdkODZiZmJlMDVhNTQzIn0.gURVvIPM1LunAUx8juqYM-Z4RlscueXqozLHm0PRBeI"
  >
    {{ label() }}
  </a> `,
})
export class TicketButton {
  readonly label = input('Купить билет');
  readonly shape = input<'ticket' | 'plain'>('ticket');
}
