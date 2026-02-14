import { Component, computed, DestroyRef, inject, input, OnInit, signal } from '@angular/core';
import { RpcService } from '../rpc.service';
import { Block } from '../models/block.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-block-details',
  imports: [CommonModule],
  templateUrl: './block-details.component.html',
  styleUrl: './block-details.component.css',
})
export class BlockDetailsComponent implements OnInit {
  rpcService = inject(RpcService);
  destroyRef = inject(DestroyRef);
  blockNumber = input<number | string>('');

  block = signal<Block | null>(null);
  blockDetails = computed(() => {
    return {
      ...this.block(),
      number: this.block() ? parseInt(this.block()!.number || '0') : null,
      timestamp: new Date(parseInt(this.block()!.timestamp || '0') * 1000),
      size: parseInt(this.block()?.size || '0'),
      gasUsed: parseInt(this.block()?.gasUsed || '0'),
      gasLimit: parseInt(this.block()?.gasLimit || '0'),
      gasUsagePercent: this.block()
        ? (
            (parseInt(this.block()!.gasUsed || '0') / parseInt(this.block()!.gasLimit || '1')) *
            100
          ).toFixed(2)
        : null,
      reward: this.block()
        ? (
            (parseInt(this.block()!.baseFeePerGas || '0') / 1e18) *
            parseInt(this.block()!.gasUsed || '0')
          ).toFixed(4) + ' Eth'
        : null,
    };
  });

  ngOnInit(): void {
    const subscription = this.rpcService
      .getBlockByAnyParams(this.blockNumber())
      .subscribe((response) => {
        this.block.set(response.result);
        console.log(this.block());
      });
    this.destroyRef.onDestroy(() => subscription.unsubscribe());
  }
}
