import {Component, OnInit, WritableSignal, inject, effect} from '@angular/core';
import {Router, RouterOutlet} from '@angular/router';
import {DocumentService} from '../../services/document.service';
import {Document} from '../../models/document.model';
import {MatToolbar} from '@angular/material/toolbar';
import {MatButton} from '@angular/material/button';
import {TitleCasePipe} from '@angular/common';
import {AnnotationService} from '../../services/annotation-service';
import {Annotation} from '../../models/annotation.model';

@Component({
  selector: 'app-viewer',
  imports: [
    RouterOutlet,
    MatToolbar,
    MatButton,
    TitleCasePipe
  ],
  templateUrl: './viewer.html',
  styleUrl: './viewer.scss'
})
export class Viewer implements OnInit {
  private readonly documentService = inject(DocumentService);
  private readonly router = inject(Router);

  documentSignal!: WritableSignal<Document | null>;
  annotationSignal!: WritableSignal<Annotation[]>;

  annotationService = inject(AnnotationService);

  constructor() {
    effect(() => {
      const document = this.documentService.documentSignal();
      if (document) {
        this.documentSignal.set(document);
        this.navigateToDocumentView(document);
      }
    });
  }


  ngOnInit(): void {
    this.initializeDocument();
  }

  save(): void {
    const document = this.documentSignal();
    const annotation = this.annotationSignal();
    if (document) {
      this.logDocumentData(document, annotation);
    }
  }

  clearAllAnnotations(): void {
    this.annotationService.clearAnnotations()
  }


  private initializeDocument(): void {
    this.annotationSignal = this.annotationService.annotationsSignal;
    this.documentSignal = this.documentService.documentSignal;
    this.documentService.loadDocument();
  }


  private navigateToDocumentView(document: Document): void {
    this.router.navigate([`viewer/view/${document?.id}`]);
  }

  private logDocumentData({id, name, pages}: Document, annotations: Annotation[]): void {
    console.log({
      id,
      name,
      type: 'pdf',
      format: 'A4',
      date: new Date().toISOString(),
      pages,
      annotations
    });
  }
}
