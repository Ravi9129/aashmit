import { Component, computed, input } from '@angular/core';

const ICON_PATHS = {
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6 6 18',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4-4',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.5 20c1-4 4-5.5 7.5-5.5s6.5 1.5 7.5 5.5',
  bag: 'M5 8h14l1 12H4L5 8ZM9 10V7a3 3 0 0 1 6 0v3',
  heart: 'M12 20S4 15 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.200C20 15 12 20 12 20Z',
  'chevron-left': 'M15 5l-7 7 7 7',
  'chevron-right': 'M9 5l7 7-7 7',
  'chevron-down': 'M5 9l7 7 7-7',
  'arrow-up': 'M12 20V5M6 11l6-6 6 6',
  pause: 'M9 6v12M15 6v12',
  play: 'M8 5l11 7-11 7V5Z',
  truck:
    'M3 6h11v10H3V6ZM14 10h4l3 3v3h-7v-6ZM7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
  cash: 'M3 7h18v10H3V7ZM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM6 10v4M18 10v4',
  returns: 'M8 5 4 9l4 4M4 9h10a5 5 0 0 1 0 10H8',
  plus: 'M12 5v14M5 12h14',
  eye: 'M2.500 12C5 7.500 8 5.500 12 5.500s7 2 9.500 6.500c-2.500 4.500-5.500 6.500-9.500 6.500S5 16.500 2.500 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  rotate:
    'M21 12c0 2.200-4 4-9 4s-9-1.800-9-4 4-4 9-4c3 0 5.700.6 7.300 1.600M20 5.500v4.300h-4.300',
  expand: 'M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5',
  minus: 'M5 12h14',
  check: 'M5 12.500l4.500 4.500L19 7.500',
  star: 'M12 4l2.500 5.200 5.700.8-4.100 4 1 5.700-5.100-2.700-5.100 2.700 1-5.700-4.100-4 5.700-.8L12 4Z',
  store: 'M4 10v10h16V10M3 10l2-6h14l2 6H3ZM9 20v-6h6v6',
  box: 'M4 8l8-4 8 4v8l-8 4-8-4V8ZM4 8l8 4 8-4M12 12v8',
  tag: 'M4 4h8l8 8-8 8-8-8V4ZM8 8h.01',
  settings: 'M4 7h9M17 7h3M15 5v4M4 17h3M11 17h9M9 15v4',
  chart: 'M4 20h16M7 16v-5M12 16V6M17 16v-8',
  users:
    'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7ZM3 20c.5-4 3-6 6-6s5.500 2 6 6M16 4.500a3.500 3.500 0 0 1 0 6.500M18 14.500c2 .8 2.800 3 3 5.500',
  bell: 'M6 16v-6a6 6 0 0 1 12 0v6l2 2H4l2-2ZM10 21h4',
  share: 'M12 15V4M8 8l4-4 4 4M5 12v8h14v-8',
  gift: 'M4 9h16v4H4V9ZM6 13h12v8H6v-8ZM12 9v12M12 9C8 9 7 4 10 4c2 0 2 5 2 5s0-5 2-5c3 0 2 5-2 5Z',
  compare: 'M4 7h13M14 4l3 3-3 3M20 17H7M10 14l-3 3 3 3',
  chat: 'M4 5h16v11H10l-4 4v-4H4V5ZM8 9h8M8 12h5',
  microphone:
    'M12 15a3 3 0 0 0 3-3V7a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3ZM6 11.500a6 6 0 0 0 12 0M12 17.500V21M9 21h6',
  pin: 'M12 21c5-5 7-8 7-11a7 7 0 1 0-14 0c0 3 2 6 7 11ZM12 12.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z',
} as const;

export type IconName = keyof typeof ICON_PATHS;

@Component({
  selector: 'app-icon',
  templateUrl: './icon.html',
  styleUrl: './icon.css',
})
export class Icon {
  readonly name = input.required<IconName>();
  protected readonly path = computed(() => ICON_PATHS[this.name()]);
}
