import { Component, signal, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css'
})
export class Hero implements OnInit, OnDestroy {
  currentSlide = signal(0);
  slides = [
    {
      id: 1,
      image: '/slide4.png',
      title: 'Tu pasión, nuestra experiencia',
      description: 'Te brindamos asesorías deportivas personalizadas para que alcances tus objetivos de manera efectiva y segura.'
    },
    {
      id: 2,
      image: '/slide2.jpg',
      title: 'Entrena con los mejores, alcanza tus sueños',
      description: 'Nuestro equipo de profesionales te guía en cada paso, haciendo que cada entrenamiento cuente.'
    },
    {
      id: 3,
      image: '/slide3.jpg',
      title: 'Transforma tu rutina en resultados',
      description: 'Con nuestro asesoramiento especializado, llevarás tu rendimiento al siguiente nivel. ¡Comienza hoy!'
    }
  ];
  
  private intervalId: any;

  ngOnInit() {
    this.startAutoSlide();
  }

  ngOnDestroy() {
    this.stopAutoSlide();
  }

  startAutoSlide() {
    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  stopAutoSlide() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  nextSlide() {
    this.currentSlide.update(v => (v + 1) % this.slides.length);
  }

  prevSlide() {
    this.currentSlide.update(v => (v - 1 + this.slides.length) % this.slides.length);
  }

  goToSlide(index: number) {
    this.currentSlide.set(index);
    this.stopAutoSlide();
    this.startAutoSlide();
  }
}
