import { Routes } from '@angular/router';

//Layouts
import { GuestComponent } from './layouts/guest/guest.component';
import { AdminComponent } from './layouts/admin/admin.component';

//Pages
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { SignUpComponent } from './pages/signup/signup.component';

export const routes: Routes = [
	{
	    path: '',
	    component: GuestComponent, // parent layout
	    children: [
	      { 
	        path: '', 
	        component: HomeComponent 
	      },
	      
	    ],
	},
	{ 
	    path: 'login', 
	    component: LoginComponent 
	},
	{ 
	    path: 'signup', 
	    component: SignUpComponent 
	},
];
