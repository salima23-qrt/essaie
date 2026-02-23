import { Component, ChangeDetectionStrategy, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Service } from '../services/service';
import { Book } from '../models/book.model';

@Component({
  selector: 'app-book',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './book.html',
  styleUrl: './book.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BookComponent implements OnInit {
 
  books = signal<Book[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);


  nextId = signal<number>(1);
  selectedBook = signal<Book | null>(null);
  showForm = signal<boolean>(false);
  editingId = signal<number | null>(null);

  formData = signal<Partial<Book>>({
    title: '',
    author: '',
    rating: 0,
  });

  totalBooks = computed(() => this.books().length);
  availableBooks = computed(() => this.books().length);
  sortedBooks = computed(() => {
    const sorted = [...this.books()].sort((a, b) =>
      a.title.localeCompare(b.title)
    );
    return sorted;
  });

  constructor(private bookService: Service) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    this.loading.set(true);
    this.error.set(null);
    this.bookService.getBooks().subscribe({
      next: (books) => {
        this.books.set(books);
        if (books.length > 0) {
          const maxId = Math.max(...books.map(b => b.id || 0));
          this.nextId.set(maxId + 1);
        }
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error loading books:', err);
        this.error.set('Error loading books');
        this.loading.set(false);
      },
    });
  }

  openAddForm(): void {
    this.editingId.set(null);
    this.selectedBook.set(null);
    this.resetForm();
    this.showForm.set(true);
  }

  openEditForm(book: Book): void {
    this.editingId.set(book.id || null);
    this.selectedBook.set(book);
    this.formData.set({ ...book });
    this.showForm.set(true);
  }

  addBook(): void {
    if (!this.formData().title || !this.formData().author) {
      alert('Please fill in all required fields');
      return;
    }

    const newBook: Book = {
      title: this.formData().title!,
      author: this.formData().author!,
      rating: this.formData().rating || 0,
    };

    this.bookService.addBook(newBook).subscribe({
      next: (book) => {
        this.books.update((books) => [...books, book]);
        this.closeForm();
      },
      error: (err) => {
        console.error('Error adding book:', err);
        this.error.set('Error adding book');
      },
    });
  }

  updateBook(): void {
    const id = this.editingId();
    if (!id) return;

    if (!this.formData().title || !this.formData().author) {
      alert('Please fill in all required fields');
      return;
    }

    const updatedBook: Book = {
      id,
      title: this.formData().title!,
      author: this.formData().author!,
      rating: this.formData().rating || 0,
    };

    this.bookService.updateBook(id, updatedBook).subscribe({
      next: (book) => {
        this.books.update((books) =>
          books.map((b) => (b.id === id ? book : b))
        );
        this.closeForm();
      },
      error: (err) => {
        console.error('Error updating book:', err);
        this.error.set('Error updating book');
      },
    });
  }

  deleteBook(id: number): void {
    if (confirm('Are you sure you want to delete this book?')) {
      this.bookService.deleteBook(id).subscribe({
        next: () => {
          this.books.update((books) => books.filter((book) => book.id !== id));
        },
        error: (err) => {
          console.error('Error deleting book:', err);
          this.error.set('Error deleting book');
        },
      });
    }
  }

  closeForm(): void {
    this.showForm.set(false);
    this.resetForm();
    this.editingId.set(null);
    this.selectedBook.set(null);
  }

  resetForm(): void {
    this.formData.set({
      title: '',
      author: '',
      rating: 0,
    });
  }

  updateFormField(field: keyof Book, value: string | number): void {
    this.formData.update((data) => ({
      ...data,
      [field]: value,
    }));
  }
}
