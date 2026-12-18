import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BackToTop } from './core/layout/back-to-top';
import { SiteFooter } from './core/layout/site-footer';
import { SiteHeader } from './core/layout/site-header';

@Component({
  imports: [RouterOutlet, SiteHeader, SiteFooter, BackToTop],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
