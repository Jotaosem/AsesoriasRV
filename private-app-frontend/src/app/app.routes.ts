import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Dashboard } from './components/dashboard/dashboard';
import { QuoteManager } from './components/quote-manager/quote-manager';
import { ClientManager } from './components/client-manager/client-manager';
import { ProjectTracker } from './components/project-tracker/project-tracker';
import { AuthGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'dashboard', component: Dashboard, canActivate: [AuthGuard] },
  { path: 'quotes', component: QuoteManager, canActivate: [AuthGuard] },
  { path: 'clients', component: ClientManager, canActivate: [AuthGuard] },
  { path: 'projects', component: ProjectTracker, canActivate: [AuthGuard] },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' }
];
