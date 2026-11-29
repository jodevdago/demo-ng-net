import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-test',
  standalone: true,
  imports: [MatInputModule, ReactiveFormsModule, MatFormFieldModule, MatButtonModule, CommonModule],
  templateUrl: './test.component.html',
  styleUrl: './test.component.scss',
})
export class TestComponent {
  fb = inject(FormBuilder);

  form = this.fb.nonNullable.group({
    items: this.fb.array([this.createItem()]),
  });

  get items() {
    return this.form.get('items') as FormArray;
  }

  createItem(): FormGroup<{
    name: FormControl<string>;
    price: FormControl<number>;
  }> {
    return this.fb.nonNullable.group({
      name: ['', Validators.required],
      price: [0, Validators.required],
    });
  }

  duplicate(): void {
    this.items.push(this.createItem());
  }

  remove(index: number): void {
    this.items.removeAt(index);
  }
}
