import { Component, inject, input } from '@angular/core';
import { Transaction } from '../models/block.interface';
import { Router } from '@angular/router';

@Component({
  selector: 'app-txn',
  imports: [],
  templateUrl: './txn.component.html',
  styleUrl: './txn.component.css',
  host: {
    '(click)': 'goToTxnDetails()',
  },
})
export class TxnComponent {
  router = inject(Router);
  txn = input.required({
    transform: (txn: Transaction) => {
      return {
        ...txn,
        // number: `${parseInt(txn.number || '0')}`,
        // timestamp: Math.floor(Date.now() / 1000 - parseInt(txn.timestamp, 16)).toString(),
        // reward: `${((parseInt(txn.baseFeePerGas || '0') / 1e18) * parseInt(txn.gasUsed || '0')).toFixed(4)} Eth`,
        txnHash: txn.hash,
        truncatedTxnHash: `${txn.hash.slice(0, 7)}...${txn.hash.slice(-7)}`,
        from: `${txn.from.slice(0, 8)}...${txn.from.slice(-7)}`,
        to: `${txn.to ? txn.to.slice(0, 7) + '...' + txn.to.slice(-7) : 'Contract Creation'}`,
        valueEth: `${(parseInt(txn.value, 16) / 1e18).toFixed(6)} Eth`,
      };
    },
  });

  goToTxnDetails() {
    this.router.navigate(['/transaction', this.txn().hash]);
  }
}
