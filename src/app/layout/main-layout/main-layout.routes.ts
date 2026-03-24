import { Routes } from "@angular/router";
import { MainLayout } from "./main-layout";
import { Home } from "../../pages/home/home";
import { Inventory } from "../../pages/inventory/inventory";
import { Contact } from "../../pages/contact/contact";

export const mainLayoutRoutes: Routes = [
    {
        path: '',
        component: MainLayout,
        children: [
            {path: '',component: Home,},
            {path: 'contact', component: Contact},
            {path: 'inventory', component: Inventory},
        ],
    },
];
