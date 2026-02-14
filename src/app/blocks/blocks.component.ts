import { Component, computed, DestroyRef, effect, inject, signal } from '@angular/core';
import { BlockComponent } from '../block/block.component';
import { RpcService } from '../rpc.service';
import { Block } from '../models/block.interface';
import { catchError, forkJoin, of, switchMap, throwError, timer } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-blocks',
  imports: [BlockComponent],
  templateUrl: './blocks.component.html',
  styleUrl: './blocks.component.css',
})
export class BlocksComponent {
  rcpService = inject(RpcService);
  destroyRef = inject(DestroyRef);
  private latestBlocks = signal<Block[]>([]);
  isLoading = signal<boolean>(false);
  isError = signal<boolean>(false);
  errMsg = signal<string>('');

  readonly blockLists = computed(() => {
    return this.latestBlocks()
      .filter((block) => block !== undefined)
      .sort((a, b) => parseInt(b.number || '0') - parseInt(a.number || '0'))
      .slice(0, 5);
  });

  ngOnInit(): void {
    this.loadBlocks();
  }
  constructor() {
    effect(() => {
      this.rcpService.refresh();
      this.loadBlocks();
    });
  }
  loadBlocks() {
    timer(0, 12000)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        switchMap(() => this.rcpService.getAllBlock()),
        switchMap((response) => {
          const blockNumberHex = (response as any).result;
          const blockNumber = parseInt(blockNumberHex, 16);
          console.log('Latest Block Number:', blockNumber);

          const blockObservables = [];
          for (let i = 0; i < 10; i++) {
            blockObservables.push(this.rcpService.getBlockByAnyParams(blockNumber - i));
          }
          return forkJoin(blockObservables);
        }),
      )
      .subscribe({
        next: (responses) => {
          this.latestBlocks.set(responses.map((res) => res.result));
        },

      });
  }
}
