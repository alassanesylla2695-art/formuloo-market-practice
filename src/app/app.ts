
import { Component } from '@angular/core';
import { ProductCardComponent, Product } from './product-card/product-card';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductCardComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  products: Product[] = [
    {
      id: 1,
      name: 'Smartphone Samsung',
      category: 'Électronique',
      price: 150000,
      image: 'https://picsum.photos/300?random=1'
    },
    {
      id: 2,
      name: 'Chaussures Nike',
      category: 'Mode',
      price: 45000,
      image: 'https://picsum.photos/300?random=2'
    },
    {
      id: 3,
      name: 'Montre élégante',
      category: 'Accessoires',
      price: 35000,
      image: 'https://picsum.photos/300?random=3'
    }
  ];

  onAddToCart(product: Product): void {
    console.log(
      'Produit ajouté au panier :',
      product.name,
      '- Prix :',
      product.price,
      'FCFA'
    );
  }
}
