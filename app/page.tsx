"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { ShoppingCart, Search, Heart, HelpCircle, ShoppingBag, Menu } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import introJs from "intro.js"
import "intro.js/introjs.css"

// Product type definition
type Product = {
  id: number
  name: string
  price: number
  image: string
  category: string
}

export default function EcommercePage() {
  const [cartItems, setCartItems] = useState<number>(0)
  const [priceRange, setPriceRange] = useState<number[]>([0])
  const [selectedCategory, setSelectedCategory] = useState<string>("all")

  // Sample product data
  const products: Product[] = [
    { id: 1, name: "Casual T-Shirt", price: 29.99, image: "/plain-white-tshirt.png", category: "clothing" },
    { id: 2, name: "Running Shoes", price: 89.99, image: "/assorted-shoes.png", category: "footwear" },
    {
      id: 3,
      name: "Wireless Headphones",
      price: 129.99,
      image: "/diverse-people-listening-headphones.png",
      category: "electronics",
    },
    { id: 4, name: "Denim Jeans", price: 59.99, image: "/folded-denim-stack.png", category: "clothing" },
    { id: 5, name: "Smartwatch", price: 199.99, image: "/modern-smartwatch.png", category: "electronics" },
    { id: 6, name: "Backpack", price: 49.99, image: "/colorful-backpack-on-wooden-table.png", category: "accessories" },
  ]

  // Filter products based on selected category and price range
  const filteredProducts = products.filter(
    (product) =>
      (selectedCategory === "all" || product.category === selectedCategory) &&
      product.price >= 0 &&
      product.price <= (priceRange[0] || 200),
  )

  // Add to cart function
  const addToCart = () => {
    setCartItems(cartItems + 1)
  }

  // Start the tour
  const startTour = () => {
    // Add custom styling to make tooltips more modern
    const customStyles = document.createElement("style")
    customStyles.innerHTML = `
    .introjs-tooltip {
      border-radius: 12px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
      border: none;
      max-width: 350px;
    }
    .introjs-tooltiptext {
      font-size: 14px;
      line-height: 1.6;
      color: #333;
    }
    .introjs-tooltipbuttons {
      border-top: 1px solid #f0f0f0;
      padding-top: 10px;
    }
    .introjs-button {
      text-shadow: none;
      border-radius: 6px;
      font-weight: 500;
      padding: 8px 16px;
      border: none;
      background: #f5f5f5;
      color: #333;
    }
    .introjs-nextbutton {
      background: hsl(var(--primary));
      color: white;
    }
    .introjs-nextbutton:hover, .introjs-nextbutton:focus {
      background: hsl(var(--primary) / 0.9);
      color: white;
      box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
    }
    .introjs-helperLayer {
      border-radius: 8px;
      box-shadow: 0 0 0 1000px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(0, 0, 0, 0.1) !important;
    }
    .introjs-tooltip-title {
      font-weight: 600;
      font-size: 16px;
      margin-bottom: 8px;
    }
  `
    document.head.appendChild(customStyles)

    introJs()
      .setOptions({
        steps: [
          {
            intro: `
            <div>
              <h3 class="introjs-tooltip-title">Welcome to ShopEasy!</h3>
              <p>Let's take a quick tour to help you get the most out of your shopping experience.</p>
            </div>
          `,
          },
          {
            element: document.querySelector('[data-intro="header"]') as HTMLElement,
            intro: `
            <div>
              <h3 class="introjs-tooltip-title">Navigation</h3>
              <p>This navigation bar gives you quick access to all sections of our store, including categories, deals, and your account.</p>
            </div>
          `,
          },
          {
            element: document.querySelector('[data-intro="search"]') as HTMLElement,
            intro: `
            <div>
              <h3 class="introjs-tooltip-title">Smart Search</h3>
              <p>Find exactly what you're looking for with our powerful search feature. Try searching by product name, category, or brand.</p>
            </div>
          `,
          },
          {
            element: document.querySelector('[data-intro="cart"]') as HTMLElement,
            intro: `
            <div>
              <h3 class="introjs-tooltip-title">Your Shopping Cart</h3>
              <p>View your selected items, adjust quantities, and proceed to checkout when you're ready to complete your purchase.</p>
            </div>
          `,
          },
          {
            element: document.querySelector('[data-intro="filters"]') as HTMLElement,
            intro: `
            <div>
              <h3 class="introjs-tooltip-title">Smart Filtering</h3>
              <p>Narrow down your options by category, price range, and more to find the perfect products for your needs.</p>
            </div>
          `,
          },
          {
            element: document.querySelector('[data-intro="products"]') as HTMLElement,
            intro: `
            <div>
              <h3 class="introjs-tooltip-title">Product Selection</h3>
              <p>Browse our curated collection of high-quality products. Click on any item to see detailed information.</p>
            </div>
          `,
          },
          {
            element: document.querySelector('[data-intro="product-card"]') as HTMLElement,
            intro: `
            <div>
              <h3 class="introjs-tooltip-title">Product Details</h3>
              <p>Each card shows you the essential information about a product, including image, price, and category. Use the buttons to add items to your cart or wishlist.</p>
            </div>
          `,
          },
          {
            element: document.querySelector('[data-intro="footer"]') as HTMLElement,
            intro: `
            <div>
              <h3 class="introjs-tooltip-title">Additional Resources</h3>
              <p>Find helpful links, subscribe to our newsletter for exclusive deals, and access customer support options here.</p>
            </div>
          `,
          },
        ],
        showProgress: true,
        showBullets: false,
        disableInteraction: false,
        hideNext: false,
        tooltipClass: "customTooltip",
        prevLabel: "Back",
        nextLabel: "Next",
        doneLabel: "Finish",
      })
      .start()
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white border-b" data-intro="header">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
              <Link href="/" className="flex items-center space-x-2">
                <ShoppingBag className="h-6 w-6" />
                <span className="font-bold text-xl hidden sm:inline-block">ShopEasy</span>
              </Link>
            </div>

            <nav className="hidden md:flex items-center space-x-6">
              <Link href="#" className="font-medium hover:text-primary">
                Home
              </Link>
              <Link href="#" className="font-medium hover:text-primary">
                Shop
              </Link>
              <Link href="#" className="font-medium hover:text-primary">
                Categories
              </Link>
              <Link href="#" className="font-medium hover:text-primary">
                Deals
              </Link>
              <Link href="#" className="font-medium hover:text-primary">
                About
              </Link>
            </nav>

            <div className="flex items-center space-x-4">
              <div className="relative hidden sm:block" data-intro="search">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input type="search" placeholder="Search products..." className="pl-10 w-[200px] lg:w-[300px]" />
              </div>

              <Button variant="ghost" size="icon" className="relative" data-intro="cart">
                <ShoppingCart className="h-5 w-5" />
                {cartItems > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0">
                    {cartItems}
                  </Badge>
                )}
              </Button>

              <Button variant="ghost" size="icon">
                <Heart className="h-5 w-5" />
              </Button>

              <Button
                variant="outline"
                size="icon"
                onClick={startTour}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <HelpCircle className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar filters */}
          <aside className="w-full md:w-64 space-y-6" data-intro="filters">
            <div>
              <h3 className="font-medium mb-3">Categories</h3>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="clothing">Clothing</SelectItem>
                  <SelectItem value="footwear">Footwear</SelectItem>
                  <SelectItem value="electronics">Electronics</SelectItem>
                  <SelectItem value="accessories">Accessories</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <h3 className="font-medium mb-3">Price Range</h3>
              <div className="space-y-4">
                <Slider defaultValue={[200]} max={200} step={1} value={priceRange} onValueChange={setPriceRange} />
                <div className="flex justify-between">
                  <span>$0</span>
                  <span>${priceRange[0] || 200}</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Product grid */}
          <div className="flex-1" data-intro="products">
            <h2 className="text-2xl font-bold mb-6">Featured Products</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <Card key={product.id} className="overflow-hidden" data-intro="product-card">
                  <div className="relative h-48 bg-muted">
                    <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-2 right-2 bg-white rounded-full h-8 w-8"
                    >
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>

                  <CardContent className="p-4">
                    <Badge className="mb-2">{product.category}</Badge>
                    <CardTitle className="text-lg">{product.name}</CardTitle>
                    <p className="font-bold mt-2">${product.price.toFixed(2)}</p>
                  </CardContent>

                  <CardFooter className="p-4 pt-0 flex justify-between">
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                    <Button size="sm" onClick={addToCart}>
                      Add to Cart
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-muted py-8 mt-12" data-intro="footer">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">ShopEasy</h3>
              <p className="text-muted-foreground">
                Your one-stop shop for all your needs. Quality products at affordable prices.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Shop</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-foreground">
                    New Arrivals
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-foreground">
                    Best Sellers
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-foreground">
                    Discounts
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-foreground">
                    Clearance
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Customer Service</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-foreground">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-foreground">
                    FAQs
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-foreground">
                    Shipping
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-foreground">
                    Returns
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Stay Connected</h3>
              <p className="text-muted-foreground mb-4">Subscribe to our newsletter for updates and promotions.</p>
              <div className="flex">
                <Input placeholder="Your email" className="rounded-r-none" />
                <Button className="rounded-l-none">Subscribe</Button>
              </div>
            </div>
          </div>

          <div className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm">© 2023 ShopEasy. All rights reserved.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <Link href="#" className="text-muted-foreground hover:text-foreground">
                Privacy Policy
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
