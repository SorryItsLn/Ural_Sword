import { Component } from '@angular/core';

import { Photo } from '../../shared/photo/photo';

@Component({
  selector: 'app-partners',
  imports: [Photo],
  styleUrl: './partners.scss',
  templateUrl: './partners.html',
})
export class Partners {
  protected readonly partners = [
    { name: 'Клуб «Берн»', url: 'https://vk.ru/uber_bern', icon: 'assets/img/uber-bern-icon.jpg' },
    {
      name: 'Меч России',
      url: 'https://vk.ru/mechrossii',
      icon: 'assets/img/russia_blade_icon.jpg',
    },
    { name: 'Путь меча', url: 'https://vk.ru/mechrossii', icon: 'assets/img/sword_way_icon.jpg' },
    { name: 'ИСБ России', url: 'https://vk.ru/hmbrussia', icon: 'assets/img/isb_russia_icon.jpg' },
    {
      name: 'Школы ИСБ России',
      url: 'https://vk.ru/hmbschools',
      icon: 'assets/img/isb_schols_icon.jpg',
    },
  ];
}
