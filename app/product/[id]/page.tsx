"use client"

import { useState, use } from "react"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowLeft, Heart, Minus, Plus, Check, Truck, Shield, Gift } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { getBouquetById, addOns, type AddOn } from "@/lib/data"
import { useCart } from "@/lib/cart-context"
import { BouquetCard } from "@/components/bouquet-card"
import { bouquets } from "@/lib/data"

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const bouquet = getBouquetById(id)
  
  if (!bouquet) {
    notFound()
  }

  const [selectedSize, setSelectedSize] = useState(bouquet.sizes[1]?.name || bouquet.sizes[0].name)
  const [quantity, setQuantity] = useState(1)
  const [selectedAddOns, setSelectedAddOns] = useState<AddOn[]>([])
  const [cardMessage, setCardMessage] = useState("")
  const [addedToCart, setAddedToCart] = useState(false)
  const { addItem } = useCart()

  const selectedSizeData = bouquet.sizes.find((s) => s.name === selectedSize)
  const basePrice = bouquet.price * (selectedSizeData?.priceMultiplier || 1)
  const addOnsTotal = selectedAddOns.reduce((sum, addon) => sum + addon.price, 0)
  const totalPrice = (basePrice + addOnsTotal) * quantity

  const toggleAddOn = (addon: AddOn) => {
    setSelectedAddOns((prev) =>
      prev.find((a) => a.id === addon.id)
        ? prev.filter((a) => a.id !== addon.id)
        : [...prev, addon]
    )
  }

  const handleAddToCart = () => {
    addItem({
      bouquet,
      quantity,
      size: selectedSize,
      addOns: selectedAddOns,
      message: cardMessage,
    })
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const relatedBouquets = bouquets
    .filter((b) => b.id !== bouquet.id && b.category === bouquet.category)
    .slice(0, 4)

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumb */}
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Дэлгүүр рүү буцах
          </Link>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <div className="relative aspect-square rounded-3xl overflow-hidden bg-secondary">
                <Image
                  src={bouquet.image}
                  alt={bouquet.name}
                  fill
                  className="object-cover"
                  priority
                />
                {bouquet.popular && (
                  <span className="absolute top-4 left-4 px-3 py-1.5 text-sm font-medium bg-primary text-primary-foreground rounded-full">
                    Алдартай
                  </span>
                )}
                {bouquet.new && (
                  <span className="absolute top-4 left-4 px-3 py-1.5 text-sm font-medium bg-accent text-accent-foreground rounded-full">
                    Шинэ
                  </span>
                )}
              </div>
              <Button
                variant="secondary"
                size="icon"
                className="absolute top-4 right-4 rounded-full"
              >
                <Heart className="h-5 w-5" />
              </Button>
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col"
            >
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
                {bouquet.name}
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">{bouquet.description}</p>

              {/* Flowers included */}
              <div className="mt-6">
                <h3 className="text-sm font-medium text-foreground mb-2">Оруулсан цэцгүүд</h3>
                <div className="flex flex-wrap gap-2">
                  {bouquet.flowers.map((flower) => (
                    <span
                      key={flower}
                      className="px-3 py-1 rounded-full bg-secondary text-sm text-secondary-foreground"
                    >
                      {flower}
                    </span>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="mt-8">
                <h3 className="text-sm font-medium text-foreground mb-3">Хэмжээг сонгох</h3>
                <div className="flex flex-wrap gap-3">
                  {bouquet.sizes.map((size) => (
                    <button
                      key={size.name}
                      onClick={() => setSelectedSize(size.name)}
                      className={`px-6 py-3 rounded-xl border-2 transition-all ${
                        selectedSize === size.name
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <span className="block font-medium text-foreground">{size.name}</span>
                      <span className="text-sm text-muted-foreground">
                        MNT {(bouquet.price * size.priceMultiplier).toFixed(2)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Add-ons */}
              <div className="mt-8">
                <h3 className="text-sm font-medium text-foreground mb-3">Нэмэлтүүд</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {addOns.map((addon) => (
                    <button
                      key={addon.id}
                      onClick={() => toggleAddOn(addon)}
                      className={`relative p-3 rounded-xl border-2 transition-all text-left ${
                        selectedAddOns.find((a) => a.id === addon.id)
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      {selectedAddOns.find((a) => a.id === addon.id) && (
                        <div className="absolute top-2 right-2 h-5 w-5 rounded-full bg-primary flex items-center justify-center">
                          <Check className="h-3 w-3 text-primary-foreground" />
                        </div>
                      )}
                      <span className="block text-sm font-medium text-foreground">
                        {addon.name}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        +MNT {addon.price.toFixed(2)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Card Message */}
              {selectedAddOns.find((a) => a.id === "card") && (
                <div className="mt-6">
                  <h3 className="text-sm font-medium text-foreground mb-2">
                    Таны мэндчилгээ
                  </h3>
                  <Textarea
                    placeholder="Таны сэтгэлийн үгээ энд бичээрэй..."
                    value={cardMessage}
                    onChange={(e) => setCardMessage(e.target.value)}
                    className="resize-none"
                    rows={3}
                  />
                </div>
              )}

              {/* Quantity & Add to Cart */}
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <div className="flex items-center gap-3 p-1 rounded-full bg-secondary">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-8 text-center font-medium">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <Button
                  size="lg"
                  className="flex-1 rounded-full gap-2"
                  onClick={handleAddToCart}
                >
                  {addedToCart ? (
                    <>
                      <Check className="h-5 w-5" />
                      Сагсанд нэмэгдлээ
                    </>
                  ) : (
                    <>
                      Сагсанд нэмэх - MNT {totalPrice.toFixed(2)}
                    </>
                  )}
                </Button>
              </div>

              {/* Trust Badges */}
              <div className="mt-8 grid grid-cols-3 gap-4 pt-8 border-t border-border">
                {[
                  { icon: Truck, label: "Нэг өдрийн хүргэлт" },
                  { icon: Shield, label: "Шинэлэг чанар баталгаатай" },
                  { icon: Gift, label: "Гоё савлагаа" },
                ].map((item) => (
                  <div key={item.label} className="flex flex-col items-center gap-2 text-center">
                    <div className="p-2 rounded-full bg-accent/10">
                      <item.icon className="h-5 w-5 text-accent" />
                    </div>
                    <span className="text-xs text-muted-foreground">{item.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Related Products */}
          {relatedBouquets.length > 0 && (
            <div className="mt-20">
              <h2 className="text-2xl font-bold text-foreground mb-8">Танд бас таалагдах</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedBouquets.map((b, index) => (
                  <BouquetCard key={b.id} bouquet={b} index={index} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
