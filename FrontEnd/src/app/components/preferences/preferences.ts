import { Component, OnInit } from '@angular/core';
import { CategoryService } from '../../services/category.service';
import { IdValuePair, PreferencesResponse } from '../../models/category.model';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-preferences',
  templateUrl: './preferences.html',
  styleUrls: ['./preferences.css'],
  imports: [CommonModule],
})
export class PreferencesComponent implements OnInit {
  sentiments: IdValuePair[] = [];
  categories: IdValuePair[] = [];

  selectedSentiments: number[] = [];
  selectedCategories: number[] = [];

  // NEW: State variable to manage which step is visible
  step: number = 1;

  constructor(
    private categoryService: CategoryService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    const storedSentiments = localStorage.getItem('selectedSentiments');
    const storedCategories = localStorage.getItem('selectedCategories');

    this.selectedSentiments = storedSentiments ? JSON.parse(storedSentiments) : [];
    this.selectedCategories = storedCategories ? JSON.parse(storedCategories) : [];

    this.categoryService.getPreferences().subscribe((res: PreferencesResponse) => {
      this.sentiments = res.sentiments;
      this.categories = res.categories;

      if (!storedSentiments) this.selectedSentiments = [];
      if (!storedCategories) this.selectedCategories = [];
    });
  }

  // NEW: Navigation methods for the wizard
  goToNextStep() {
    this.step = 2;
  }

  goToPreviousStep() {
    this.step = 1;
  }

  toggleSentiment(id: number) {
    const index = this.selectedSentiments.indexOf(id);
    if (index > -1) this.selectedSentiments.splice(index, 1);
    else this.selectedSentiments.push(id);
  }

  toggleCategory(id: number) {
    const index = this.selectedCategories.indexOf(id);
    if (index > -1) this.selectedCategories.splice(index, 1);
    else this.selectedCategories.push(id);
  }

  savePreferences() {
    localStorage.setItem('selectedSentiments', JSON.stringify(this.selectedSentiments));
    localStorage.setItem('selectedCategories', JSON.stringify(this.selectedCategories));

    console.log('Button clicked, starting request...');

    this.categoryService
      .saveUserPreferences(this.selectedSentiments, this.selectedCategories)
      .subscribe({
        next: (newsResponse) => {
          if (newsResponse && newsResponse.length > 0) {
            console.log('✅ Data received, NOW navigating:', newsResponse);
            this.router.navigateByUrl('/feed', {
              state: { feedData: newsResponse },
            });
          } else {
            console.warn('⚠️ Backend returned empty news list.');
          }
        },
        error: (err) => {
          console.error('❌ Backend error:', err);
        },
      });
  }

  isSentimentSelected(id: number): boolean {
    return this.selectedSentiments.includes(id);
  }

  isCategorySelected(id: number): boolean {
    return this.selectedCategories.includes(id);
  }

  getVibe(value: string): string {
    if (value === 'إيجابي') return 'positive';
    if (value === 'محايد') return 'neutral';
    if (value === 'سلبي') return 'negative';
    return 'neutral';
  }
}
