import { Component, inject, input } from '@angular/core';
import { Block } from '../models/block.interface';
import { Router } from '@angular/router';

@Component({
  selector: 'app-block',
  imports: [],
  templateUrl: './block.component.html',
  styleUrl: './block.component.css',
})
export class BlockComponent {
  router = inject(Router);
  block = input.required({
    transform: (block: Block) => {
      return {
        ...block,
        number: `${parseInt(block.number || '0')}`,
        timestamp: Math.floor(Date.now() / 1000 - parseInt(block.timestamp, 16)).toString(),
        reward: `${((parseInt(block.baseFeePerGas || '0') / 1e18) * parseInt(block.gasUsed || '0')).toFixed(4)} Eth`,
        miner: `${block.miner.slice(0, 7)}...${block.miner.slice(-7)}`,
        blockHex: block.number,
      };
    },
  });

  goToDetailsPage() {
    this.router.navigate(['/block', this.block().blockHex]);
  }


}
