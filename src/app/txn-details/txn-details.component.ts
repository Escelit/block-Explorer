import { Component, inject, input, OnInit, signal } from '@angular/core';
import { RpcService } from '../rpc.service';
import { Transaction } from '../models/block.interface';
import { RouterLink } from "@angular/router";
import { HexToDecPipe } from '../pipes/hex-to-dec.pipe';

@Component({
  selector: 'app-txn-details',
  imports: [RouterLink, HexToDecPipe],
  templateUrl: './txn-details.component.html',
  styleUrl: './txn-details.component.css',
})
export class TxnDetailsComponent implements OnInit {
  hash = input<string>();

  txnDetails = signal<Transaction | null>(null);

  rpcService = inject(RpcService);

  ngOnInit(): void {
    const subscription = this.rpcService.getTransactionByHash(this.hash() || '').subscribe({
      next: (response) => {
        this.txnDetails.set(response.result);
        console.log('Transaction Details:', response);
      },
    });
  }
}
