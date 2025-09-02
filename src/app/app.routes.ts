import {Routes} from '@angular/router';
import {Viewer} from './components/viewer/viewer';
import {View} from './components/view/view';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'viewer'
  },
  {
    path: 'viewer',
    component: Viewer,
    children: [
      {
        path: 'view/:id',
        component: View
      }
    ]
  }
];
