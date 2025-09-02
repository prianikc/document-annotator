import {
  Component,
  computed,
  ElementRef,
  inject,
  Input,
  signal,
  ViewChild
} from '@angular/core';
import {Page} from '../../models/document.model';
import {CdkDrag} from '@angular/cdk/drag-drop';
import {MatButton, MatIconButton} from '@angular/material/button';
import {MatIcon} from '@angular/material/icon';
import {Annotation} from '../../models/annotation.model';
import {AnnotationService} from '../../services/annotation-service';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-page-component',
  imports: [
    CdkDrag,
    MatIcon,
    MatIconButton,
    MatButton,
    FormsModule
  ],
  templateUrl: './page-component.html',
  styleUrl: './page-component.scss'
})
export class PageComponent {
  @Input({required: true}) page!: Page;
  @ViewChild('imageContainer') imageContainer!: ElementRef;
  @ViewChild('imageElement') imageElement!: ElementRef<HTMLImageElement>;

  scale = signal(1);
  dragPosition = signal({x: 0, y: 0});
  isImageLoaded = signal(false);

  scaleTransform = computed(() => `scale(${this.scale()})`);
  currentAnnotations = computed(() =>
    this.annotationService.getAnnotations()().filter(a => a.page === this.page.number)
  );

  private annotationService = inject(AnnotationService);

  private readonly MIN_SCALE = 0.5;
  private readonly MAX_SCALE = 4;
  private readonly SCALE_STEP = 0.1;
  private readonly DEFAULT_ANNOTATION_WIDTH = 200;
  private readonly DEFAULT_ANNOTATION_HEIGHT = 100;


  onImageLoad(): void {
    this.isImageLoaded.set(true);
    this.scale.set(this.scale());
  }

  zoomIn(): void {
    const oldScale = this.scale();
    const newScale = Math.min(oldScale + this.SCALE_STEP, this.MAX_SCALE);
    this.scale.set(newScale);
  }

  zoomOut(): void {
    const newScale = Math.max(this.scale() - this.SCALE_STEP, this.MIN_SCALE);
    this.scale.set(newScale);
  }

  resetScale(): void {
    this.scale.set(1);
  }

  resetPosition(): void {
    this.dragPosition.set({x: 0, y: 0});
  }

  addAnnotation(event: MouseEvent): void {
    event.preventDefault();

    if (event.button !== 1) return;
    if (!this.isImageLoaded()) {
      console.warn('Image not loaded yet');
      return;
    }

    const {x: clickX, y: clickY} = this.calculateRelativeCoordinates(event);
    const newAnnotation = this.createNewAnnotation(clickX, clickY);

    this.annotationService.addAnnotation(newAnnotation);
  }

  private calculateRelativeCoordinates(event: MouseEvent): { x: number; y: number } {
    const container = this.imageContainer.nativeElement;
    const rect = container.getBoundingClientRect();

    const offsetX = (event.clientX - rect.left - this.dragPosition().x) / this.scale();
    const offsetY = (event.clientY - rect.top - this.dragPosition().y) / this.scale();

    return {
      x: offsetX,
      y: offsetY
    };
  }

  updateAnnotationText(annotationId: string, text: string): void {
    this.annotationService.updateAnnotation(annotationId, {text});
  }

  private createNewAnnotation(x: number, y: number): Annotation {
    const annotations = this.currentAnnotations();
    const maxZIndex = annotations.length > 0
      ? Math.max(...annotations.map(a => a.zIndex))
      : 0;

    return {
      id: crypto.randomUUID(),
      text: '',
      x,
      y,
      width: this.DEFAULT_ANNOTATION_WIDTH,
      height: this.DEFAULT_ANNOTATION_HEIGHT,
      color: '#dca93c',
      zIndex: maxZIndex + 1,
      page: this.page.number,
      scale: this.scale()
    };
  }

  deleteAnnotation(annotation: Annotation): void {
    this.annotationService.deleteAnnotation(annotation.id);
  }

  calculateAnnotationWidth(annotation: Annotation): number {
    return annotation.width;
  }

  calculateAnnotationHeight(annotation: Annotation): number {
    return annotation.height;
  }

  calculateAbsoluteAnnotationX(annotation: Annotation): number {
    return annotation.x;
  }

  calculateAbsoluteAnnotationY(annotation: Annotation): number {
    return annotation.y;
  }

  getScaleDisplayValue(): string {
    return this.scale().toFixed(2);
  }
}
