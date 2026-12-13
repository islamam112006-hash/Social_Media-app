import { bootstrapApplication } from '@angular/platform-browser';
import { applicationConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, applicationConfig)
  .catch((err) => console.error(err));
