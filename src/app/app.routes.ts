import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Profile } from './pages/profile/profile';
import { Login } from './pages/login/login';
import { UserDetail } from './pages/user-detail/user-detail';

export const routes: Routes = [
    {path: "", component : Home},
    {path: "about", component: About},
    {path: "profile", component: Profile},
    {path: "login", component: Login},
    {path: "user-detail", component: UserDetail},

    
    {path: "**", redirectTo : ''}


    // lazy loadin code 


    // {path: "something", 
    //     children : [
    //         {path: "setting", component : Seting},
    //         {path: "edit", loadComponent  : ()=> import('./pages/login/login').then((c)=>c.user) },

    //     ]
    // }
];
