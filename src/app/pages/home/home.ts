import { Component } from '@angular/core';
import { Carousel } from "../../ui/carousel/carousel";
import { List } from "../../ui/list/list";
import { Alert } from "../../ui/alert/alert";
import { Accordion } from "../../ui/accordion/accordion";

@Component({
  selector: 'app-home',
  imports: [Carousel, List, Alert, Accordion,],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
