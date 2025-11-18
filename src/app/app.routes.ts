import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'Overview',
        loadComponent: () => import('./features/overview/overview').then(m => m.Overview)
    },
    {
        path:'Messages',
        loadComponent: () => import('./features/messages/messages').then(m => m.Messages)
    },
    {
        path:'Payments',
        loadComponent: () => import('./features/payments/payments').then(m => m.Payments)
    },
    {
        path:'History',
        loadComponent: () => import('./features/history/history').then(m => m.History)
    },
    {
        path:'Smart',
        loadComponent: () => import('./features/smart-routes/smart-routes').then(m => m.SmartRoutes)
    },
    {
    }
];
