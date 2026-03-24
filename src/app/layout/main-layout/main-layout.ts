import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nav } from '../nav/nav';
import { Footer } from '../footer/footer';


@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, Nav, Footer],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout {}
