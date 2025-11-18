import { Component } from '@angular/core';
import { Sidebar } from '../sidebar/sidebar';
import { Navbar } from '../navbar/navbar';
import { OrdersPanel } from '../orders-panel/orders-panel';
import { Map } from '../map/map';

@Component({
  selector: 'app-layout',
  imports: [
    Sidebar,
    Navbar,
    OrdersPanel,
    Map,
  ],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
})
export class Layout {

}
