import { Component } from '@angular/core';
import { RouterOutlet } from "@angular/router";
import { APP_NAME, APP_TAGLINE } from '../../core/app-brand';

@Component({
  selector: 'app-auth-layout',
  imports: [RouterOutlet],
  templateUrl: './auth-layout.component.html',
  styleUrl: './auth-layout.component.css',
})
export class AuthLayoutComponent {
  readonly appName = APP_NAME;
  readonly tagline = APP_TAGLINE;
}
