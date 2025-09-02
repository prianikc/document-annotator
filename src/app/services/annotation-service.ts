import {Injectable, signal} from '@angular/core';
import {Annotation} from '../models/annotation.model';

@Injectable({
  providedIn: 'root'
})
export class AnnotationService {
  annotationsSignal = signal<Annotation[]>([]);

  getAnnotations() {
    return this.annotationsSignal.asReadonly();
  }

  addAnnotation(annotation: Annotation): void {
    this.annotationsSignal.update(annotations => [...annotations, annotation]);
  }

  updateAnnotation(id: string, changes: Partial<Annotation>): void {
    this.annotationsSignal.update(annotations =>
      annotations.map(a => a.id === id ? {...a, ...changes} : a)
    );
  }

  deleteAnnotation(id: string): void {
    this.annotationsSignal.update(annotations => annotations.filter(a => a.id !== id));
  }

  clearAnnotations(): void {
    this.annotationsSignal.set([]);
  }
}
