import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router'; // Importación necesaria

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet], // Asegúrate de que RouterOutlet esté aquí
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent { }