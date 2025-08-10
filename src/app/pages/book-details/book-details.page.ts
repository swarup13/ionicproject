import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-book-details',
  templateUrl: './book-details.page.html',
  styleUrls: ['./book-details.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class BookDetailsPage implements OnInit {

  bookId: number = 1;
  book: any;

  constructor(private route: ActivatedRoute) { }

  ngOnInit() {
    this.route.queryParamMap.subscribe(params => {
      const idParam = this.route.snapshot.queryParamMap.get('id');
      this.bookId = idParam ? +idParam : 0;
      this.loadBookDetails();
    });
  }

  loadBookDetails() {
    const bookData = [


      {
        id: 1,
        title: 'Atomic Habits',
        author: 'James Clear',
        category: 'Self-help',
        price: 349,
        rating: 4.8,
        published: 2018,
        description: 'An insightful guide on how tiny changes can create remarkable results.',
        longDescription: `Atomic Habits explores how small habits, decision-making, and daily routines compound into life-changing outcomes. James Clear provides scientific reasoning and practical strategies to break bad habits and form good ones.`,
        image: 'assets/imagees/atomic-habit.jpg'
      },
      {
        id: 2,
        title: 'Clean Code',
        author: 'Robert C. Martin',
        category: 'Programming',
        price: 599,
        rating: 4.7,
        published: 2008,
        description: 'A must-read for developers focused on writing cleaner and maintainable code.',
        longDescription: `Clean Code dives deep into software craftsmanship and teaches how to write code that's readable, efficient, and less prone to bugs.`,
        image: 'assets/imagees/clean-code.jpg'
      },
      {
        id: 3,
        title: 'The Pragmatic Programmer',
        author: 'Andrew Hunt & David Thomas',
        category: 'Programming',
        price: 499,
        rating: 4.9,
        published: 1999,
        description: 'Timeless advice for programmers seeking mastery in their craft.',
        longDescription: `It covers a wide range of practical advice from design patterns to tooling and communication to help you become a pragmatic developer.`,
        image: 'assets/imagees/grapic-design.jpg'
      },
      {
        id: 4,
        title: 'Take The Risk',
        author: 'Ben Carson',
        category: 'Motivational',
        price: 299,
        rating: 4.4,
        published: 2009,
        description: 'A powerful story on overcoming fear and making bold life decisions.',
        longDescription: `In Take The Risk, Dr. Ben Carson shares lessons from his life and encourages readers to face fear with faith and purpose.`,
        image: 'assets/imagees/take_the_risk.jpg'
      },
      {
        id: 5,
        title: 'Life Span',
        author: 'David A. Sinclair',
        category: 'Science',
        price: 429,
        rating: 4.6,
        published: 2019,
        description: 'A cutting-edge look at aging and how science is rewriting what it means to grow old.',
        longDescription: `Lifespan presents revolutionary findings on aging and explores the biological processes behind it.`,
        image: 'assets/imagees/life-span.jpg'
      },
      {
        id: 6,
        title: 'The Passion Within',
        author: 'Sarah Walker',
        category: 'Personal Growth',
        price: 259,
        rating: 4.3,
        published: 2016,
        description: 'A story of inner fire, purpose, and finding your creative spirit.',
        longDescription: `A motivational journey through self-discovery, resilience, and following one's artistic intuition.`,
        image: 'assets/imagees/the_passion_within.jpg'
      },
      {
        id: 7,
        title: 'Your Soul is a River',
        author: 'Nikita Gill',
        category: 'Poetry',
        price: 319,
        rating: 4.5,
        published: 2017,
        description: 'Poetic reflections on healing, empowerment, and emotional rebirth.',
        longDescription: `This collection blends poetry with themes of emotional healing and inner strength for those learning to flow again.`,
        image: 'assets/imagees/your-soul-is-river.jpg'
      }
    ];
    this.book = bookData.find(b => b.id === this.bookId);
  }

}
