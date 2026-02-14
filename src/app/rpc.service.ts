import { inject, Injectable, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';

import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RpcService {
  http = inject(HttpClient);
  RPC = 'https://arbitrum-sepolia.infura.io/v3/8e6dc1c34c4d4d5caf5f5bada4260f26';
  pNode_url = 'https://ethereum-rpc.publicnode.com';
  blocks = signal<any[]>([]);
  isError = signal<boolean>(false);
  isLoading = signal<boolean>(false);
  errMsg = signal<string>('');
  refresh = signal<boolean>(false);

  getAllBlock(): Observable<any> {
    return this.http
      .post(this.pNode_url, {
        jsonrpc: '2.0',
        method: 'eth_blockNumber',
        params: [],
        id: 'promise',
      })
      .pipe(catchError(this.handleError));
  }

  getBlockByAnyParams(param: string | number): Observable<any> {
    return this.http
      .post(this.pNode_url, {
        jsonrpc: '2.0',
        method: 'eth_getBlockByNumber',
        params: [param, false],
        id: 3,
      })
      .pipe(
        catchError((err: HttpErrorResponse) => {
          console.log(err.status);

          let errMessage = '';

          this.isError.set(true);
          this.isLoading.set(false);

          if (err.status == 0) {
            errMessage = 'An Error occured check your internet connectivity';
          } else {
            errMessage = `Internal server Error ${err.status}`;
          }

          this.errMsg.set(errMessage);
          const customError = {
            status: err.status,
            message: errMessage,
            originalError: err,
          };

          console.log(errMessage);

          return throwError(() => customError);
        }),
      );
  }

  getTransactionsOfLatestBlock(): Observable<any> {
    return this.http.post(this.pNode_url, {
      jsonrpc: '2.0',
      method: 'eth_getBlockByNumber',
      params: ['latest', true],
      id: 3,
    });
  }

  getTransactionByHash(txnHash: string): Observable<any> {
    return this.http.post(this.pNode_url, {
      jsonrpc: '2.0',
      method: 'eth_getTransactionByHash',
      params: [txnHash],
      id: 4,
    });
  }

  // handlError = (err: HttpErrorResponse)=> {}

  handleError = (err: HttpErrorResponse) => {
    console.log(err.status);

    let errMessage = '';

    this.isError.set(true);
    this.isLoading.set(false);

    if (err.status == 0) {
      errMessage = 'An Error occured check your internet connectivity';
    } else {
      errMessage = `Internal server Error ${err.status}`;
    }

    this.errMsg.set(errMessage);
    const customError = {
      status: err.status,
      message: errMessage,
      originalError: err,
    };

    return throwError(() => customError);
  }
}
