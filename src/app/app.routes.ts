import { Routes, RouterModule } from '@angular/router';
import {Privado} from './pages/privado/privado';
import {Publica} from './pages/publica/publica';
import { Login } from './pages/login/login';
import {authGuard} from './auth/auth-guard-guard';


export const routes: Routes = [
  {
    path:"privado",
    component: Privado,
    canActivate: [authGuard]
  },
  {
    path:"publica",
    component:  Publica
  },
  {
    path:"login",
    component: Login
  },
  {
    path: "",
    redirectTo: "/publica",
    pathMatch: "full"
  },

];
