import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'mis productos de la tienda';
  nuevoProducto = '';

  productos = [
    { nombre: 'Pan', favorito: true },
    { nombre: 'Carne', favorito: true },
    { nombre: 'Huevo', favorito: false },
    { nombre: 'Leche', favorito: false }
  ];

  alternarFavorito(p: any) {
    p.favorito = !p.favorito;
  }

  agregar() {
    if (this.nuevoProducto.trim()) {
      this.productos.push({
        nombre: this.nuevoProducto,
        favorito: false
      });
      this.nuevoProducto = '';
    }
  }

  eliminar(indice: number) {
    this.productos.splice(indice, 1);
  }
}
