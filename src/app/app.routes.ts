import { Routes } from '@angular/router';
import { HomePage } from './home/pages/home-page/home-page';
import { Catalogo } from './components/catalogo/catalogo';
import { Services } from './components/servicios/services';
import { NotFound } from './components/not-found/not-found';
import { Tienda } from './components/tienda/tienda';
import { Contacto } from './components/contacto/contacto';
import { Usuario } from './components/usuario/usuario';
import { Login } from './components/login/login';
import { CarritoComponent } from './components/carrito-component/carrito-component';
import { Registro } from './components/registro/registro';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
    //Ruta pagina de inicio
    {
        path: '',
        component: HomePage
    },

    //Ruta para los componentes
    {
        path: 'catalogo',
        component: Catalogo
    },
    {
        path: 'servicios',
        component: Services
    },
    {
        path: 'tienda',
        component: Tienda
    },
    {
        path: 'contacto',
        component: Contacto
    },

    //Ruta protegida
    {
        path: 'usuario',
        component: Usuario,
        canActivate: [authGuard]
    },
    //----------------------
    {
        path: 'login',
        component: Login
    },
    {
        path: 'registro',
        component: Registro
    },
    {
        path: 'carrito',
        component: CarritoComponent
    },

    //Ruta para URLs fallidas
    {
        path: '**',
        component: NotFound
    }
];
