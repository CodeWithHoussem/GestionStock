import { Component } from '@angular/core';

@Component({
  selector: 'app-sidbar2',
  templateUrl: './sidbar2.component.html',
  styleUrls: ['./sidbar2.component.css']
})
export class Sidbar2Component {
  isMenuVisible = false;

  toggleMenu() {
    this.isMenuVisible = !this.isMenuVisible;
  }

}
