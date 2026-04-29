"use client"

import { useParams } from "next/navigation"
import { motion } from "framer-motion"
import { Star, Clock, DollarSign, ChevronLeft, MapPin } from "lucide-react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MenuItemCard, MenuItemCardSkeleton } from "@/components/menu-item-card"
import { Button } from "@/components/ui/button"
import { restaurants, menuItems } from "@/lib/data"
import { useMemo } from "react"

export default function RestaurantPage() {
  const params = useParams()
  const id = params.id as string
  
  const restaurant = restaurants.find((r) => r.id === id)
  const menu = menuItems[id] || []

  const categorizedMenu = useMemo(() => {
    const categories: Record<string, typeof menu> = {}
    menu.forEach((item) => {
      if (!categories[item.category]) {
        categories[item.category] = []
      }
      categories[item.category].push(item)
    })
    return categories
  }, [menu])

  if (!restaurant) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Ресторан олдсонгүй
            </h1>
            <p className="text-muted-foreground mb-4">
              Таны хайж буй ресторан байхгүй байна.
            </p>
            <Link href="/browse">
              <Button>Ресторануудыг хайх</Button>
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
        {/* Hero Image */}
        <div className="relative h-64 sm:h-80 lg:h-96 overflow-hidden">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/20 to-transparent" />
          
          <div className="absolute top-4 left-4">
            <Link href="/browse">
              <Button
                variant="secondary"
                size="icon"
                className="rounded-full bg-background/80 backdrop-blur-sm hover:bg-background"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>

        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
          {/* Restaurant Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card rounded-2xl p-6 shadow-lg border border-border"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
                  {restaurant.name}
                </h1>
                <p className="text-muted-foreground mt-1">{restaurant.cuisine} төрөл хоол</p>
                
                <div className="flex flex-wrap items-center gap-4 mt-4">
                  <div className="flex items-center gap-1.5">
                    <div className="flex items-center gap-1 rounded-lg bg-primary/10 px-2 py-1">
                      <Star className="h-4 w-4 fill-primary text-primary" />
                      <span className="text-sm font-semibold text-primary">
                        {restaurant.rating}
                      </span>
                    </div>
                    <span className="text-sm text-muted-foreground">(200+ үнэлгээ)</span>
                  </div>
                  
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span className="text-sm">{restaurant.deliveryTime}</span>
                  </div>
                  
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <DollarSign className="h-4 w-4" />
                    <span className="text-sm">MNT {restaurant.deliveryFee.toFixed(2)} хүргэлт</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>0.8 миль зайтай</span>
              </div>
            </div>
          </motion.div>

          {/* Menu Section */}
          <div className="py-8">
            {Object.entries(categorizedMenu).map(([category, items], categoryIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: categoryIndex * 0.1 }}
                className="mb-8"
              >
                <h2 className="text-xl font-bold text-foreground mb-4 sticky top-16 bg-background py-2 z-10">
                  {category}
                </h2>
                <div className="space-y-4">
                  {items.map((item, index) => (
                    <MenuItemCard
                      key={item.id}
                      item={item}
                      restaurantName={restaurant.name}
                      index={index}
                    />
                  ))}
                </div>
              </motion.div>
            ))}

            {menu.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">
                  Цэсийн зүйлс шинэчлэгдэж байна. Удахгүй дахин шалгаарай!
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
