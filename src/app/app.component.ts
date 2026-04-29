import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router'; // Importación necesaria

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html', // <--- ASEGÚRATE DE QUE ESTO COINCIDA
  styleUrls: ['./app.component.css']
})

export class AppComponent {}