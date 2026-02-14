import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { TxnComponent } from '../txn/txn.component';
import { RpcService } from '../rpc.service';
import { Transaction } from '../models/block.interface';
import { interval, startWith, switchMap } from 'rxjs';


@Component({
  selector: 'app-txns',
  imports: [TxnComponent],
  templateUrl: './txns.component.html',
  styleUrl: './txns.component.css',
})
export class TxnsComponent {

  // className = 'container'

  rpcService = inject(RpcService);
  transactions = signal<Transaction[]>([]);

  destroyRef = inject(DestroyRef);

  txns = computed(() => this.transactions().slice(0, 5));

  ngOnInit(): void {
    const subscription = interval(12000)
      .pipe(
        startWith(0),
        switchMap(() => this.rpcService.getTransactionsOfLatestBlock()),
      )
      .subscribe({
        next: (response) => {
          this.transactions.set(response.result.transactions);
        },
      });
    this.destroyRef.onDestroy(() => subscription.unsubscribe());
  }
}
