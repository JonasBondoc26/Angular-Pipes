import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PipesDemoComponent } from './pipes-demo/pipes-demo.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PipesDemoComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'angular-pipes';
}
