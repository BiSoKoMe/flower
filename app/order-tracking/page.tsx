"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Check, Package, Truck, Home, Phone, MessageCircle, Flower2 } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"

const orderSteps = [
  {
    id: 1,
    title: "Захиалга баталгаажсан",
    description: "Таны захиалга хүлээн авлаа",
    icon: Check,
  },
  {
    id: 2,
    title: "Бэлтгэж байна",
    description: "Манай цэцэгчид таны баглааг бэлтгэж байна",
    icon: Flower2,
  },
  {
    id: 3,
    title: "Хүргэлтэнд гарлаа",
    description: "Таны цэцэгс замдаа байна",
    icon: Truck,
  },
  {
    id: 4,
    title: "Хүргэгдлээ",
    description: "Сайхан цэцгүүдээ таашаагаарай!",
    icon: Home,
  },
]

export default function OrderTrackingPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [estimatedTime, setEstimatedTime] = useState("14:30 - 15:30")
  const [orderNumber] = useState(() => "PB-" + Math.random().toString(36).substring(2, 8).toUpperCase())

  // Simulate order progress
  useEffect(() => {
    const timer1 = setTimeout(() => setCurrentStep(2), 3000)
    const timer2 = setTimeout(() => setCurrentStep(3), 8000)
    const timer3 = setTimeout(() => setCurrentStep(4), 15000)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
    }
  }, [])

  useEffect(() => {
    if (currentStep === 3) {
      setEstimatedTime("10-15 минут")
    } else if (currentStep === 4) {
      setEstimatedTime("Хүргэгдлээ!")
    }
  }, [currentStep])

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {/* Success Message */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-20 h-20 mx-auto mb-6 rounded-full bg-accent/20 flex items-center justify-center"
            >
              <Check className="h-10 w-10 text-accent" />
            </motion.div>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
              Захиалгад баярлалаа!
            </h1>
            <p className="text-muted-foreground">
              Захиалга #{orderNumber}
            </p>
          </motion.div>

          {/* Estimated Delivery */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="p-6 rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 mb-8 text-center"
          >
            <p className="text-sm text-muted-foreground mb-1">Төлөвлөсөн хүргэлт</p>
            <p className="text-2xl font-bold text-foreground">{estimatedTime}</p>
          </motion.div>

          {/* Progress Tracker */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="p-6 rounded-2xl bg-card border border-border mb-8"
          >
            <h2 className="text-lg font-semibold text-foreground mb-6">Захиалгын төлөв</h2>

            <div className="relative">
              {/* Progress Line */}
              <div className="absolute left-[22px] top-0 bottom-0 w-0.5 bg-border">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${((currentStep - 1) / (orderSteps.length - 1)) * 100}%` }}
                  transition={{ duration: 0.5 }}
                  className="w-full bg-primary"
                />
              </div>

              {/* Steps */}
              <div className="space-y-8">
                {orderSteps.map((step, index) => {
                  const isCompleted = currentStep > step.id
                  const isCurrent = currentStep === step.id
                  const Icon = step.icon

                  return (
                    <motion.div
                      key={step.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="relative flex items-start gap-4"
                    >
                      <motion.div
                        animate={{
                          scale: isCurrent ? [1, 1.1, 1] : 1,
                          backgroundColor:
                            isCompleted || isCurrent
                              ? "var(--primary)"
                              : "var(--secondary)",
                        }}
                        transition={{
                          scale: { repeat: isCurrent ? Infinity : 0, duration: 2 },
                        }}
                        className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-full border-2 ${
                          isCompleted || isCurrent
                            ? "border-primary bg-primary"
                            : "border-border bg-secondary"
                        }`}
                      >
                        <Icon
                          className={`h-5 w-5 ${
                            isCompleted || isCurrent
                              ? "text-primary-foreground"
                              : "text-muted-foreground"
                          }`}
                        />
                      </motion.div>
                      <div className="flex-1 pt-1">
                        <h3
                          className={`font-medium ${
                            isCompleted || isCurrent
                              ? "text-foreground"
                              : "text-muted-foreground"
                          }`}
                        >
                          {step.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">{step.description}</p>
                        {isCurrent && currentStep < 4 && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="mt-2 flex items-center gap-2"
                          >
                            <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                            <span className="text-xs text-primary font-medium">Ажил үргэлжилж байна</span>
                          </motion.div>
                        )}
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </motion.div>

          {/* Driver Info (shown when out for delivery) */}
          {currentStep >= 3 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 rounded-2xl bg-card border border-border mb-8"
            >
              <h2 className="text-lg font-semibold text-foreground mb-4">Таны хүргэгч</h2>
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
                    alt="Хүргэгч"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">Michael S.</p>
                  <p className="text-sm text-muted-foreground">Хүргэлтийн түнш</p>
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-4 h-4 fill-yellow-400"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                    <span className="text-sm text-muted-foreground ml-1">4.9</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" className="rounded-full">
                    <Phone className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" className="rounded-full">
                    <MessageCircle className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Delivery Address */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="p-6 rounded-2xl bg-card border border-border mb-8"
          >
            <h2 className="text-lg font-semibold text-foreground mb-2">Хүргэлтийн хаяг</h2>
            <p className="text-muted-foreground">Жишээ: 123 Жишээ гудамж, 4Б байр</p>
            <p className="text-muted-foreground">Жишээ: Улаанбаатар, 00000</p>
          </motion.div>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link href="/shop" className="flex-1">
              <Button variant="outline" className="w-full rounded-full">
                Худалдаа үргэлжлүүлэх
              </Button>
            </Link>
            <Link href="/" className="flex-1">
              <Button className="w-full rounded-full">Нүүр хуудас руу буцах</Button>
            </Link>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
