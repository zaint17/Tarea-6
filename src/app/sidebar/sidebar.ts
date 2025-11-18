import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
  RouterLink
  ],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.scss'],
})
export class Sidebar {

  openTracking = false;

  menu = [
    { label: "Overview", icon: "fa-solid fa-house", route: "/overview" },

    {
      label: "Tracking",
      icon: "fa-solid fa-location-arrow",
      isParent: true,
      children: [
        { label: "My orders", route: "/orders" },
        { label: "Active routes", route: "/routes/active" },
        { label: "Popular routes", route: "/routes/popular" },
        { label: "Danger zones", route: "/routes/danger" },
        { label: "Weather forecast", route: "/weather" },
      ]
    },

    { label: "Messages", icon: "fa-solid fa-envelope", route: "/messages" },
    { label: "Payments", icon: "fa-solid fa-wallet", route: "/payments" },
    { label: "History", icon: "fa-solid fa-clock", route: "/history" },
    { label: "Smart routes", icon: "fa-solid fa-compass", route: "/smart" }
  ];
}
