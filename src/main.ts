import { platformBrowserDynamic } from '@angular/platform-browser-dynamic'; // ✅ Correct import
import { AppModule } from './app/app.module';

platformBrowserDynamic().bootstrapModule(AppModule, {
  ngZoneEventCoalescing: true,
})
  .catch(err => console.error(err));
