import { Component } from '@angular/core';
import { HeroSection } from '../../components/hero-section/hero-section';
import { ServiceGrid } from '../../components/service-grid/service-grid';
import { FeaturedBooks } from '../../components/featured-books/featured-books';
import { Testimonials } from '../../components/testimonials/testimonials';

@Component({
  selector: 'app-home-page',
  imports: [HeroSection, ServiceGrid, FeaturedBooks, Testimonials],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss'
})
export class HomePage {

}
