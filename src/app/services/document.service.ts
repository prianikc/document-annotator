import {Injectable, WritableSignal, signal, inject} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Document} from '../models/document.model';
import {AnnotationService} from './annotation-service';

@Injectable({
  providedIn: 'root'
})
export class DocumentService {
  private http = inject(HttpClient);

  readonly documentSignal: WritableSignal<Document | null> = signal(null);

  loadDocument() {
    this.http.get<Document>('assets/1.json').subscribe((doc: Document) => {
      this.documentSignal.set(doc);
    });
  }
}

