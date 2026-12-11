import { Component } from '@angular/core';

import { Photo } from '../../shared/photo/photo';

@Component({
  selector: 'app-school',
  imports: [Photo],
  styleUrl: './school.scss',
  templateUrl: './school.html',
})
export class School {
  protected readonly vkUrl = 'https://vk.ru/hmbschoolperm';

  protected readonly training = [
    'Много спаррингов: все фехтовальные номинации, профбои и отработка отдельных элементов',
    'ОФП и СФП',
    'Тренажёрный зал',
    'Щиты и набор оружия',
    'Гири разных весов',
    'Борцовский ковёр',
    'Жёсткое ристалище',
    'Снаряжение на первое время занятий, пока не обзаведётесь своим тренировочным инвентарём',
    'Индивидуальный подход',
  ];
}
