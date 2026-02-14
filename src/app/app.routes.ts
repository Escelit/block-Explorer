import { Routes } from '@angular/router';
import { TxnDetailsComponent } from './txn-details/txn-details.component';
import { BlockDetailsComponent } from './block-details/block-details.component';
import { HomeComponent } from './home/home.component';
import { BlocksComponent } from './blocks/blocks.component';
import { TxnsComponent } from './txns/txns.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  {
    path: 'blocks',
    component: BlocksComponent,
  },
  {path: 'block/:blockNumber', component: BlockDetailsComponent},
  {path: 'transacttions', component: TxnsComponent},
  { path: 'transaction/:hash', component: TxnDetailsComponent },
];
