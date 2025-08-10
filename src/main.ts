import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';
// import { provideStorage } from '@ionic/storage-angular';
import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
import { makeEnvironmentProviders } from '@angular/core';
import { Drivers, Storage } from '@ionic/storage';


bootstrapApplication(AppComponent, {
  providers: [
    provideStorage({ name: '__bookexplorerdb', driverOrder: [Drivers.IndexedDB, Drivers.LocalStorage] }),
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
     
    
     
  ]
});


function provideStorage(options: { name: string; driverOrder: any[] }) {
  return makeEnvironmentProviders([
    {
      provide: Storage,
      useFactory: async () => {
        const storage = new Storage(options);
        await storage.create();
        return storage;
      }
    },
    { provide: Drivers, useValue: Drivers }
  ]);
}


