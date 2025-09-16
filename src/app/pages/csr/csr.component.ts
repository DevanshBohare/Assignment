
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-csr',
  templateUrl: './csr.component.html',
  styleUrls: ['./csr.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class CsrComponent implements OnInit {
  


  constructor(private router: Router) { }
  goToBlank() {
    this.router.navigate(['/blank']);
  }

  getStepColor(index: number): string {
    const colors = ['#4CAF50', '#2196F3', '#FFC107', '#FF5722'];
    return colors[index % colors.length];
  }

  ngOnInit(): void {
  }

  onStartPartnership(): void {
    this.router.navigate(['/blank']);
  }
}