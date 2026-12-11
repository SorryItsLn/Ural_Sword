import { Component } from '@angular/core';

import { TicketButton } from '../../shared/ticket-button/ticket-button';

@Component({
  selector: 'app-program',
  imports: [TicketButton],
  styleUrl: './program.scss',
  templateUrl: './program.html',
})
export class Program {
  protected readonly schedule = [
    { time: '10:00', title: 'Открытие турнира' },
    { time: '11:00', title: 'Начало номинации 5×5' },
    { time: '15:00', title: 'Начало номинации 12×12' },
    { time: '15:30', title: 'Награждение' },
    { time: '16:00', title: 'Нетворкинг и музыкальная программа на сцене' },
  ];
}
