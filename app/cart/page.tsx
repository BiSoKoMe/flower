"use client"

import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Minus, Plus, Trash2, ShoppingBag, Truck } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart-context"

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, deliveryFee, total, itemCount } = useCart()

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center px-4"
          >
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-secondary flex items-center justify-center">
              <ShoppingBag className="h-12 w-12 text-muted-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">Таны сагс хоосон байна</h1>
            <p className="text-muted-foreground mb-8">
              Өдрийг тань гэрэлтүүлэхийн тулд сайхан цэцэг нэмээрэй
            </p>
            <Link href="/shop">
              <Button className="rounded-full">Дэлгүүр рүү</Button>
            </Link>
          </motion.div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Худалдаа үргэлжлүүлэх
          </Link>

          <h1 className="text-3xl font-bold text-foreground mb-8">
            Таны сагс ({itemCount} зүйл)
          </h1>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence mode="popLayout">
                {items.map((item, index) => {
                  const sizeData = item.bouquet.sizes.find((s) => s.name === item.size)
                  const basePrice = item.bouquet.price * (sizeData?.priceMultiplier || 1)
                  const addOnsPrice = item.addOns.reduce((sum, addon) => sum + addon.price, 0)
                  const itemTotal = (basePrice + addOnsPrice) * item.quantity

                  return (
                    <motion.div
                      key={`${item.bouquet.id}-${item.size}`}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -20, height: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex gap-4 p-4 rounded-2xl bg-card border border-border"
                    >
                      <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden flex-shrink-0">
                        <Image
                          src={item.bouquet.image}
                          alt={item.bouquet.name}
                          fill
                          className="object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-medium text-foreground">{item.bouquet.name}</h3>
                            <p className="text-sm text-muted-foreground">Хэмжээ: {item.size}</p>
                            {item.addOns.length > 0 && (
                              <p className="text-sm text-muted-foreground">
                                Нэмэлт: {item.addOns.map((a) => a.name).join(", ")}
                              </p>
                            )}
                          </div>
                          <p className="font-semibold text-foreground">MNT {itemTotal.toFixed(2)}</p>
                        </div>

                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8 rounded-full"
                              onClick={() =>
                                updateQuantity(item.bouquet.id, item.size, item.quantity - 1)
                              }
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-8 text-center font-medium">{item.quantity}</span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8 rounded-full"
                              onClick={() =>
                                updateQuantity(item.bouquet.id, item.size, item.quantity + 1)
                              }
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-destructive hover:text-destructive"
                            onClick={() => removeItem(item.bouquet.id, item.size)}
                          >
                            <Trash2 className="h-4 w-4 mr-1" />
                            Устгах
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="sticky top-24 p-6 rounded-2xl bg-card border border-border"
              >
                <h2 className="text-lg font-semibold text-foreground mb-4">Захиалгын хураангуй</h2>

                <div className="space-y-3 pb-4 border-b border-border">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Дэд дүн</span>
                    <span className="text-foreground">MNT {subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Хүргэлт</span>
                    <span className="text-foreground">
                      {deliveryFee === 0 ? (
                        <span className="text-accent">ҮНЭГҮЙ</span>
                      ) : (
                        `MNT ${deliveryFee.toFixed(2)}`
                      )}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between py-4 border-b border-border">
                  <span className="font-semibold text-foreground">Нийт</span>
                  <span className="font-semibold text-foreground">MNT {total.toFixed(2)}</span>
                </div>

                {subtotal < 75 && (
                  <div className="flex items-center gap-2 mt-4 p-3 rounded-lg bg-accent/10">
                    <Truck className="h-4 w-4 text-accent flex-shrink-0" />
                    <p className="text-xs text-accent">
                      Хүргэлт үнэгүй болохын тулд дахин MNT {(75 - subtotal).toFixed(2)} нэмээрэй
                    </p>
                  </div>
                )}

                <Link href="/checkout" className="block mt-6">
                  <Button className="w-full rounded-full" size="lg">
                    Төлбөр рүү орох
                  </Button>
                </Link>

                <p className="text-xs text-center text-muted-foreground mt-4">
                  SSL шифрлэлттэй аюулгүй төлбөр
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
