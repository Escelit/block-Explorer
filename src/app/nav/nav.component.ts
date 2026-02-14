import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-nav',
  imports: [RouterLink],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css',
  host: {
    '(window:resize)': 'onScreenResize($event)',
  },
})
export class NavComponent {
  isToggled = signal<boolean>(false);

  onToggle() {
    this.isToggled.update((initial) => !initial);
  }

  onScreenResize(event: Event) {
    // window.screenX
       if (window.innerWidth < 760) {
      this.isToggled.set(false); // collapse on small screens
    }
  }
}
