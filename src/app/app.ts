import { Component, inject, OnInit, signal } from '@angular/core';
import { NavComponent } from './nav/nav.component';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RpcService } from './rpc.service';

@Component({
  selector: 'app-root',
  imports: [NavComponent, RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  protected readonly title = signal('block-explorer');
  rpcService = inject(RpcService);
  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);

  searchTerm = signal<string>('');

  searchTermValue() {
    console.log(this.searchTerm());
  }

  ngOnInit(): void {
    console.log('App initialized', this.searchTerm());
  }

  refresh() {
    this.rpcService.isError.set(false);
    this.rpcService.refresh.update((v) => !v);
  }
}
