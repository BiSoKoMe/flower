"use client"

import { motion } from "framer-motion"
import { Plus, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart-context"
import type { MenuItem } from "@/lib/data"
import { useState } from "react"

interface MenuItemCardProps {
  item: MenuItem
  restaurantName: string
  index?: number
}

export function MenuItemCard({ item, restaurantName, index = 0 }: MenuItemCardProps) {
  const { addItem, items } = useCart()
  const [justAdded, setJustAdded] = useState(false)
  
  const cartItem = items.find((i) => i.id === item.id)
  const quantityInCart = cartItem?.quantity || 0

  const handleAddToCart = () => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      restaurant: restaurantName,
    })
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="group"
    >
      <div className="flex gap-4 p-4 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-md transition-all duration-300">
        <div className="relative flex-shrink-0 h-24 w-24 sm:h-28 sm:w-28 overflow-hidden rounded-xl">
          <img
            src={item.image}
            alt={item.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {item.popular && (
            <div className="absolute top-1 left-1 rounded-full bg-primary px-2 py-0.5 text-[10px] font-medium text-primary-foreground">
              Алдартай
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            <h3 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">
              {item.name}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
              {item.description}
            </p>
          </div>

          <div className="flex items-center justify-between mt-2">
            <span className="text-lg font-semibold text-foreground">
              MNT {item.price.toFixed(2)}
            </span>
            
            <motion.div whileTap={{ scale: 0.95 }}>
              <Button
                size="sm"
                onClick={handleAddToCart}
                className={`rounded-full h-9 transition-all duration-300 ${
                  justAdded ? "bg-green-500 hover:bg-green-500" : ""
                }`}
              >
                {justAdded ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <>
                    <Plus className="h-4 w-4 mr-1" />
                    Нэмэх
                    {quantityInCart > 0 && (
                      <span className="ml-1 px-1.5 py-0.5 rounded-full bg-primary-foreground/20 text-xs">
                        {quantityInCart}
                      </span>
                    )}
                  </>
                )}
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function MenuItemCardSkeleton() {
  return (
    <div className="flex gap-4 p-4 rounded-2xl bg-card border border-border">
      <div className="flex-shrink-0 h-24 w-24 sm:h-28 sm:w-28 bg-muted animate-pulse rounded-xl" />
      <div className="flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          <div className="h-5 w-3/4 bg-muted animate-pulse rounded" />
          <div className="h-4 w-full bg-muted animate-pulse rounded" />
        </div>
        <div className="flex items-center justify-between">
          <div className="h-6 w-16 bg-muted animate-pulse rounded" />
          <div className="h-9 w-20 bg-muted animate-pulse rounded-full" />
        </div>
      </div>
    </div>
  )
}
