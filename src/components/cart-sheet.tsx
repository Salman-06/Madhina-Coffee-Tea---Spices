
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { SheetHeader, SheetTitle, SheetFooter } from '@/components/ui/sheet';
import { useCart } from '@/hooks/use-cart';
import { Trash2, ShoppingBag } from 'lucide-react';
import { Separator } from './ui/separator';

export default function CartSheet() {
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice, cartCount } = useCart();

  return (
    <>
      <SheetHeader>
        <SheetTitle>Shopping Cart ({cartCount})</SheetTitle>
      </SheetHeader>
      {items.length > 0 ? (
        <>
        <ScrollArea className="flex-grow pr-4">
          <div className="flex flex-col gap-4 py-4">
            {items.map((item) => (
              <div key={item.product.id} className="flex items-center gap-4">
                <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md">
                  <Image
                    src={item.product.image}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                    data-ai-hint={`${item.product.category.toLowerCase()} product`}
                  />
                </div>
                <div className="flex-grow">
                  <Link href={`/products/${item.product.slug}`} className="font-medium hover:underline">
                    {item.product.name}
                  </Link>
                  <p className="text-sm text-muted-foreground">
                    ${item.product.price.toFixed(2)}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <Input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.product.id, parseInt(e.target.value, 10))}
                      className="h-8 w-16"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeFromCart(item.product.id)}
                    >
                      <Trash2 className="h-4 w-4 text-muted-foreground" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
        <SheetFooter className="mt-auto flex-col space-y-4 pt-4">
            <Separator />
            <div className="flex justify-between font-semibold">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
            </div>
            <p className="text-xs text-muted-foreground">Shipping and taxes calculated at checkout.</p>
            <Button className="w-full">Proceed to Checkout</Button>
            <Button variant="outline" className="w-full" onClick={clearCart}>
                Clear Cart
            </Button>
        </SheetFooter>
        </>
      ) : (
        <div className="flex h-full flex-col items-center justify-center text-center">
            <ShoppingBag className="h-24 w-24 text-muted-foreground" />
          <h3 className="mt-4 text-xl font-semibold">Your cart is empty</h3>
          <p className="mt-2 text-muted-foreground">
            Add some products to get started!
          </p>
          <Button asChild className="mt-6">
            <Link href="/">Continue Shopping</Link>
          </Button>
        </div>
      )}
    </>
  );
}
