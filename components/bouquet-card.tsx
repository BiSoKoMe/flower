"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Bouquet } from "@/lib/data"

interface BouquetCardProps {
  bouquet: Bouquet
  index?: number
}

export function BouquetCard({ bouquet, index = 0 }: BouquetCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="group relative"
    >
      <Link href={`/product/${bouquet.id}`}>
        <div className="relative overflow-hidden rounded-2xl bg-card border border-border shadow-sm transition-shadow hover:shadow-lg">
          {/* Image */}
          <div className="relative aspect-square overflow-hidden">
            <Image
              src={bouquet.image}
              alt={bouquet.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-2">
              {bouquet.popular && (
                <span className="px-2.5 py-1 text-xs font-medium bg-primary text-primary-foreground rounded-full">
                  Алдартай
                </span>
              )}
              {bouquet.new && (
                <span className="px-2.5 py-1 text-xs font-medium bg-accent text-accent-foreground rounded-full">
                  Шинэ
                </span>
              )}
            </div>

            {/* Wishlist button */}
            <Button
              variant="secondary"
              size="icon"
              className="absolute top-3 right-3 h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={(e) => {
                e.preventDefault()
                // Add to wishlist
              }}
            >
              <Heart className="h-4 w-4" />
            </Button>
          </div>

          {/* Content */}
          <div className="p-4">
            <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
              {bouquet.name}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
              {bouquet.flowers.join(", ")}
            </p>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-lg font-semibold text-foreground">
                MNT {bouquet.price.toFixed(2)}
              </span>
              <span className="text-xs text-muted-foreground">
                Эхлэх үнэ: MNT {(bouquet.price * 0.8).toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
