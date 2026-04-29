"use client"

import { motion } from "framer-motion"
import { Star, Clock, DollarSign } from "lucide-react"
import Link from "next/link"
import type { Restaurant } from "@/lib/data"

interface RestaurantCardProps {
  restaurant: Restaurant
  index?: number
}

export function RestaurantCard({ restaurant, index = 0 }: RestaurantCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      whileHover={{ y: -4 }}
      className="group"
    >
      <Link href={`/restaurant/${restaurant.id}`}>
        <div className="overflow-hidden rounded-2xl bg-card border border-border shadow-sm hover:shadow-lg transition-shadow duration-300">
          <div className="relative aspect-[4/3] overflow-hidden">
            <img
              src={restaurant.image}
              alt={restaurant.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {restaurant.featured && (
              <div className="absolute top-3 left-3 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                Онцлох
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>

          <div className="p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {restaurant.name}
                </h3>
                <p className="text-sm text-muted-foreground">{restaurant.cuisine}</p>
              </div>
              <div className="flex items-center gap-1 rounded-lg bg-secondary px-2 py-1">
                <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                <span className="text-sm font-medium text-foreground">{restaurant.rating}</span>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{restaurant.deliveryTime}</span>
              </div>
              <div className="flex items-center gap-0.5">
                <DollarSign className="h-4 w-4" />
                <span>MNT {restaurant.deliveryFee.toFixed(2)} хүргэлт</span>
              </div>
              <span className="text-foreground/60">{restaurant.priceRange}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export function RestaurantCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl bg-card border border-border">
      <div className="aspect-[4/3] bg-muted animate-pulse" />
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-2 flex-1">
            <div className="h-5 w-3/4 bg-muted animate-pulse rounded" />
            <div className="h-4 w-1/2 bg-muted animate-pulse rounded" />
          </div>
          <div className="h-6 w-12 bg-muted animate-pulse rounded-lg" />
        </div>
        <div className="flex items-center gap-4">
          <div className="h-4 w-20 bg-muted animate-pulse rounded" />
          <div className="h-4 w-24 bg-muted animate-pulse rounded" />
        </div>
      </div>
    </div>
  )
}
