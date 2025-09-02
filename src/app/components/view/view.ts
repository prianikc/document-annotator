import {Component, OnInit, signal, WritableSignal} from '@angular/core';
import {DocumentService} from '../../services/document.service';
import {Document} from '../../models/document.model';
import {PageComponent} from '../page-component/page-component';

@Component({
  selector: 'app-view',
  imports: [
    PageComponent
  ],
  templateUrl: './view.html',
  styleUrl: './view.scss'
})
export class View implements OnInit {
  docSignal!: WritableSignal<Document | null>;

  constructor(private ds: DocumentService) {

  }

  ngOnInit() {
    this.docSignal = this.ds.documentSignal;
  }

}
