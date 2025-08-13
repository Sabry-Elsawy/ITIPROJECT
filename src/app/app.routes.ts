import { Routes } from '@angular/router';
import { HomeComponent } from './component/home/home.component';
import { AboutComponent } from './component/about/about.component';
import { LatestComponent } from './component/latest/latest.component';
import { NotfoundComponent } from './component/notfound/notfound.component';

export const routes: Routes = [
    {path: '', redirectTo: '/home', pathMatch: 'full'},
    {path: 'home', component: HomeComponent},
    {path: 'about', component: AboutComponent},
    {path: 'latest', component: LatestComponent},
    {path: '**', component: NotfoundComponent}
];
