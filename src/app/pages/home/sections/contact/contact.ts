import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  imports: [CommonModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})

export class Contact {
  tab = 'one';

  sliderPosition = 0;

  setTab(value: string){
  this.tab = value;
  if(value === 'one'){
    this.sliderPosition = 0;
  }

  if(value === 'two'){
    this.sliderPosition = 33.333;
  }

  if(value === 'three'){
    this.sliderPosition = 66.666;
  }
  }




}
