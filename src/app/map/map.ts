import { Component, AfterViewInit } from '@angular/core';
import * as L from 'leaflet';

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [],
  templateUrl: './map.html',
  styleUrls: ['./map.scss'],
})
export class Map implements AfterViewInit {

  map!: L.Map;

  ngAfterViewInit(): void {
    // Esperar 1 tick para que Angular renderice el tamaño del contenedor
    setTimeout(() => {
      this.initMap();
      this.loadTiles();
      this.addMarkers();
    }, 0);
  }

  // Inicializa el mapa
  private initMap(): void {
    this.map = L.map('map', {
      center: [20, 0],
      zoom: 2,
      zoomControl: false,
      worldCopyJump: true,
    });
  }

  // Carga el tileLayer
  private loadTiles(): void {
  L.tileLayer(
    'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    {
      attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
    }
  ).addTo(this.map);
}

  // Agrega todos los marcadores
  private addMarkers(): void {
    this.addMarker(40, -74, 'airplane.png');
    this.addMarker(50, -10, 'airplane.png');
    this.addMarker(40, -74, 'airplane.png');
    this.addMarker(10, -30, 'ship.png');
    this.addMarker(10, -30, 'ship.png');
    this.addMarker(-20, 130, 'ship.png');
    this.addMarker(-10, 10, 'ship.png');
    this.addMarker(25, 30, 'warn.png');
    this.addMarker(30, 40, 'warn.png');
    this.addMarker(-30, 10, 'warn.png');
    this.addMarker(25, -80, 'warn.png');
  }

  // Crear marcador
  private addMarker(lat: number, lon: number, iconName: string): void {
    const icon = L.icon({
      iconUrl: `${iconName}`,
      iconSize: [40, 40],
      iconAnchor: [20, 20], // centra el icono
    });

    L.marker([lat, lon], { icon }).addTo(this.map);
  }
}
