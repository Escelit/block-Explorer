import { Component } from '@angular/core';
import { TxnsComponent } from "../txns/txns.component";
import { BlocksComponent } from "../blocks/blocks.component";

@Component({
  selector: 'app-home',
  imports: [TxnsComponent, BlocksComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {

}
