import { Component, signal, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly title = signal('angular-with-stripe');

  handler : any = null;


  constructor() {}

  ngOnInit(): void {
    // Initialization logic can go here

    this.loadStripe();

  }

  pay(amount: number) {
    var handler = (<any>window).StripeCheckout.configure({
      key: 'Your Key Here',
      locale: 'auto',
      token: function (token: any) {
        console.log('Payment Successful!', token);
        alert('Payment Successful!');
      }
    });
    handler.open({
      name: 'Demo Site',
      description: '2 widgets',
      amount: amount * 100
    });
  }
  loadStripe() {
    if(!window.document.getElementById('stripe-script')) {
      var s = window.document.createElement("script");
      s.id = "stripe-script";
      s.type = "text/javascript";
      s.src = "https://checkout.stripe.com/checkout.js"; 
      // window.document.body.appendChild(s);
      s.onload = () => {
        this.handler = (<any>window).StripeCheckout.configure({
          key: 'Your Key Here',
          locale: 'auto',
          token: function (token: any) {
            console.log('Payment Successful!', token);
            alert('Payment Successful!');
          }
        });
    }

  }
    }
}
