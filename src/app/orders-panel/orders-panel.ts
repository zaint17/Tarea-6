import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-orders-panel',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './orders-panel.html',
  styleUrls: ['./orders-panel.scss'],
})
export class OrdersPanel {
  
  // Texto que el usuario escribe en el buscador
  searchTerm: string = '';

  // Lista de órdenes
  orders = [
    {
      id: "SF2043829GH",
      status: "IN TRANSIT",
      duration: "21H",
      dataFrom: "PVG",
      dataTo: "JFK",
      departure: "OCT 15, 2024",
      arrival: "DEC 20, 2024",
      from: "Shanghai, China",
      to: "Los Angeles, USA"
    },

    {
      id: "SG3840291KR",
      status: "IN TRANSIT",
      duration: "9H",
      dataFrom: "INB",
      dataTo: "JFK",
      departure: "SEP 18, 2024",
      arrival: "NOV 20, 2024",
      from: "Mumbai Port, India",
      to: "New York, USA"
    },

    {
      id: "DE9982736BR",
      status: "PENDING",
      duration: "14H",
      dataFrom: "NRT",
      dataTo: "SYD",
      departure: "OCT 2, 2024",
      arrival: "DEC 2, 2024",
      from: "Tokyo, Japan",
      to: "Sydney, Australia"
    },

    {
      id: "FR5678920NL",
      status: "ARRIVED",
      duration: "",
      dataFrom: "DXB",
      dataTo: "RTM",
      departure: "AUG 10, 2024",
      arrival: "OCT 15, 2024",
      from: "Dubai, UAE",
      to: "Rotterdam, Netherlands"
    },

    {
      id: "JP8495732JP",
      status: "IN TRANSIT",
      duration: "21H",
      dataFrom: "YOK",
      dataTo: "ORD",
      departure: "SEP 22, 2024",
      arrival: "NOV 10, 2024",
      from: "Yokohama Port",
      to: "Chicago, USA"
    },

    {
      id: "AU4561289SG",
      status: "DELAYED",
      duration: "9H",
      dataFrom: "DFW",
      dataTo: "MEL",
      departure: "OCT 12, 2024",
      arrival: "DEC 24, 2024",
      from: "Dallas, USA",
      to: "Melbourne, Australia"
    },

    {
      id: "SG3840291KR",
      status: "IN TRANSIT",
      duration: "9H",
      dataFrom: "INB",
      dataTo: "JFK",
      departure: "SEP 18, 2024",
      arrival: "NOV 20, 2024",
      from: "Mumbai Port, India",
      to: "New York, USA"
    }
  ];

  // 🔍 Filtrado general: busca en todos los campos
  get filteredOrders() {
    const q = this.searchTerm.trim().toLowerCase();
    if (!q) return this.orders;

    return this.orders.filter(order =>
      Object.values(order).some(value =>
        (value ?? '').toString().toLowerCase().includes(q)
      )
    );
  }

  // Actualiza el término que el usuario escribe
  filterOrders(term: string) {
    this.searchTerm = term;
  }

  // Filtrado por campo específico (si luego agregas filtros avanzados)
  filterByField(field: string, term: string) {
    const q = term.trim().toLowerCase();
    if (!q) return this.orders;

    return this.orders.filter(order =>
      ((order as any)[field] ?? '')
        .toString()
        .toLowerCase()
        .includes(q)
    );
  }
}
