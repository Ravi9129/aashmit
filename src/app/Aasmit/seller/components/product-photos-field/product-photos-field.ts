import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, input, signal } from '@angular/core';
import { FormControl } from '@angular/forms';
import { PhotoService } from '@shared/api/services/photo.service';
import { apiErrorMessage } from '@shared/api/utils/api-error';
import { resizeImage } from '@shared/utils/resize-image';

const LONGEST_SIDE = 1600;

/** Uploads the photos of one colour. Names of the files decide the order of new photos. */
@Component({
  selector: 'app-product-photos-field',
  templateUrl: './product-photos-field.html',
  styleUrl: './product-photos-field.css',
})
export class ProductPhotosField {
  private readonly photo = inject(PhotoService);

  readonly label = input.required<string>();
  readonly hint = input.required<string>();
  readonly maximum = input.required<number>();
  readonly control = input.required<FormControl<string[]>>();
  protected readonly isUploading = signal(false);
  protected readonly problem = signal('');

  protected async add(field: HTMLInputElement): Promise<void> {
    const free = this.maximum() - this.control().value.length;
    const files = [...(field.files ?? [])]
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))
      .slice(0, free);
    field.value = '';
    this.problem.set('');
    this.isUploading.set(true);
    for (const file of files) {
      try {
        const picture = await resizeImage(file, LONGEST_SIDE);
        const url = await this.photo.upload('seller', picture);
        this.control().setValue([...this.control().value, url]);
      } catch (error) {
        this.problem.set(
          error instanceof HttpErrorResponse
            ? apiErrorMessage(error)
            : `${file.name} is not a JPG, PNG or WebP picture.`,
        );
        break;
      }
    }
    this.isUploading.set(false);
  }

  protected remove(url: string): void {
    this.control().setValue(this.control().value.filter((other) => other !== url));
  }

  protected putFirst(url: string): void {
    this.control().setValue([url, ...this.control().value.filter((other) => other !== url)]);
  }
}
