import { Component } from '@angular/core';
import { Hero } from './sections/hero/hero';
import { Navbar } from '../../components/navbar/navbar';
import { Services } from './sections/services/services'; 
import { About } from './sections/about/about';
import { Contact } from './sections/contact/contact';
import { Footer } from '../../components/footer/footer';


@Component({
  selector: 'app-home',
  imports: [ Hero ,Navbar,Services, About, Contact, Footer ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})

export class Home {

}
