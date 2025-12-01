import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div style="padding: .5rem; font-family: system-ui;">
      <h1 style="font-size: 1.25rem; margin-bottom: .5rem;">MediCompras</h1>
      <router-outlet></router-outlet>
    </div>
  `,
})
export class AppComponent {}
