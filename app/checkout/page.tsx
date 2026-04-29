"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Calendar, Clock, CreditCard, Lock, Check } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useCart } from "@/lib/cart-context"

export default function CheckoutPage() {
  const router = useRouter()
  const { items, subtotal, deliveryFee, total, clearCart } = useCart()
  const [isProcessing, setIsProcessing] = useState(false)
  const [deliveryDate, setDeliveryDate] = useState("")
  const [deliveryTime, setDeliveryTime] = useState("")

  const deliveryTimes = [
    "09:00 - 12:00",
    "12:00 - 15:00",
    "15:00 - 18:00",
    "18:00 - 21:00",
  ]

  // Get next 7 days for delivery date options
  const deliveryDates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() + i)
    return {
      value: date.toISOString().split("T")[0],
      label:
        i === 0
          ? "Өнөөдөр"
          : i === 1
          ? "Маргааш"
          : date.toLocaleDateString("mn-MN", {
              weekday: "short",
              month: "short",
              day: "numeric",
            }),
    }
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)

    // Simulate processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    clearCart()
    router.push("/order-tracking")
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="text-2xl font-bold text-foreground mb-4">Төлбөр хийх зүйл байхгүй</h1>
            <Link href="/shop">
              <Button className="rounded-full">Худалдаа эхлэх</Button>
            </Link>
          </div>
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
            href="/cart"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Сагс руу буцах
          </Link>

          <h1 className="text-3xl font-bold text-foreground mb-8">Төлбөрийн хэсэг</h1>

          <form onSubmit={handleSubmit}>
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Form Sections */}
              <div className="lg:col-span-2 space-y-8">
                {/* Delivery Address */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-6 rounded-2xl bg-card border border-border"
                >
                  <h2 className="text-lg font-semibold text-foreground mb-4">Хүргэлтийн хаяг</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <Label htmlFor="recipient">Хүлээн авагчийн нэр</Label>
                      <Input
                        id="recipient"
                        placeholder="Хэнд хүргэх вэ?"
                        className="mt-1.5"
                        required
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <Label htmlFor="address">Гудамжны хаяг</Label>
                      <Input
                        id="address"
                        placeholder="Жишээ: 123 Жишээ гудамж"
                        className="mt-1.5"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="apt">Орон сууц/оффис (заавал биш)</Label>
                      <Input id="apt" placeholder="Жишээ: 4Б" className="mt-1.5" />
                    </div>
                    <div>
                      <Label htmlFor="city">Хот</Label>
                      <Input id="city" placeholder="Жишээ: Улаанбаатар" className="mt-1.5" required />
                    </div>
                    <div>
                      <Label htmlFor="state">Аймаг/дүүрэг</Label>
                      <Input id="state" placeholder="Жишээ: СБД" className="mt-1.5" required />
                    </div>
                    <div>
                      <Label htmlFor="zip">Шуудангийн индекс</Label>
                      <Input id="zip" placeholder="Жишээ: 00000" className="mt-1.5" required />
                    </div>
                    <div className="sm:col-span-2">
                      <Label htmlFor="phone">Утасны дугаар</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="Жишээ: +976 99 123 4567"
                        className="mt-1.5"
                        required
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <Label htmlFor="instructions">Хүргэлтийн заавар (заавал биш)</Label>
                      <Textarea
                        id="instructions"
                        placeholder="Жишээ: Хонх дуугарах, хаалган дээр үлдээх гэх мэт."
                        className="mt-1.5"
                        rows={2}
                      />
                    </div>
                  </div>
                </motion.div>

                {/* Delivery Schedule */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="p-6 rounded-2xl bg-card border border-border"
                >
                  <h2 className="text-lg font-semibold text-foreground mb-4">Хүргэлтийн хуваарь</h2>
                  <div className="space-y-4">
                    <div>
                      <Label className="flex items-center gap-2 mb-3">
                        <Calendar className="h-4 w-4 text-primary" />
                        Огноо сонгох
                      </Label>
                      <div className="flex flex-wrap gap-2">
                        {deliveryDates.map((date) => (
                          <button
                            key={date.value}
                            type="button"
                            onClick={() => setDeliveryDate(date.value)}
                            className={`px-4 py-2 rounded-full text-sm transition-colors ${
                              deliveryDate === date.value
                                ? "bg-primary text-primary-foreground"
                                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                            }`}
                          >
                            {date.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <Label className="flex items-center gap-2 mb-3">
                        <Clock className="h-4 w-4 text-primary" />
                        Цаг сонгох
                      </Label>
                      <div className="flex flex-wrap gap-2">
                        {deliveryTimes.map((time) => (
                          <button
                            key={time}
                            type="button"
                            onClick={() => setDeliveryTime(time)}
                            className={`px-4 py-2 rounded-full text-sm transition-colors ${
                              deliveryTime === time
                                ? "bg-primary text-primary-foreground"
                                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Payment (Mock) */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="p-6 rounded-2xl bg-card border border-border"
                >
                  <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-primary" />
                    Төлбөрийн мэдээлэл
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="card">Картын дугаар</Label>
                      <Input
                        id="card"
                        placeholder="1234 5678 9012 3456"
                        className="mt-1.5"
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="expiry">Дуусах хугацаа</Label>
                        <Input id="expiry" placeholder="Сар/Жил" className="mt-1.5" required />
                      </div>
                      <div>
                        <Label htmlFor="cvv">CVV</Label>
                        <Input id="cvv" placeholder="123" className="mt-1.5" required />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="cardholder">Карт эзэмшигчийн нэр</Label>
                      <Input
                        id="cardholder"
                        placeholder="Карт дээрх нэр"
                        className="mt-1.5"
                        required
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-4 p-3 rounded-lg bg-accent/10">
                    <Lock className="h-4 w-4 text-accent" />
                    <p className="text-xs text-accent">
                      Таны төлбөрийн мэдээлэл шифрлэгдсэн, хамгаалагдсан
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="sticky top-24 p-6 rounded-2xl bg-card border border-border"
                >
                <h2 className="text-lg font-semibold text-foreground mb-4">Захиалгын хураангуй</h2>

                  {/* Items */}
                  <div className="space-y-4 mb-6">
                    {items.map((item) => {
                      const sizeData = item.bouquet.sizes.find((s) => s.name === item.size)
                      const price = item.bouquet.price * (sizeData?.priceMultiplier || 1)
                      return (
                        <div
                          key={`${item.bouquet.id}-${item.size}`}
                          className="flex gap-3"
                        >
                          <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                            <Image
                              src={item.bouquet.image}
                              alt={item.bouquet.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-foreground truncate">
                              {item.bouquet.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {item.size} x {item.quantity}
                            </p>
                          </div>
                          <p className="text-sm font-medium text-foreground">
                            MNT {(price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      )
                    })}
                  </div>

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

                  <div className="flex justify-between py-4">
                    <span className="font-semibold text-foreground">Нийт</span>
                    <span className="font-semibold text-foreground">MNT {total.toFixed(2)}</span>
                  </div>

                  <Button
                    type="submit"
                    className="w-full rounded-full"
                    size="lg"
                    disabled={isProcessing || !deliveryDate || !deliveryTime}
                  >
                    {isProcessing ? (
                      <>
                        <div className="h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin mr-2" />
                        Ажиллаж байна...
                      </>
                    ) : (
                      <>
                        <Check className="h-4 w-4 mr-2" />
                        Захиалга баталгаажуулах - MNT {total.toFixed(2)}
                      </>
                    )}
                  </Button>
                </motion.div>
              </div>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  )
}
