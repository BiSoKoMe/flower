"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { BouquetCard } from "./bouquet-card"
import { getPopularBouquets, getNewArrivals } from "@/lib/data"

export function FeaturedSection() {
  const popularBouquets = getPopularBouquets()
  const newArrivals = getNewArrivals()

  return (
    <section className="py-16 sm:py-24 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Popular Bouquets */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                Алдартай баглаанууд
              </h2>
              <p className="mt-2 text-muted-foreground">
                Хамгийн их хайрлагдсан зохиомжууд
              </p>
            </div>
            <Link href="/shop?filter=popular">
              <Button variant="ghost" className="gap-2">
                Бүгдийг харах
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularBouquets.slice(0, 4).map((bouquet, index) => (
              <BouquetCard key={bouquet.id} bouquet={bouquet} index={index} />
            ))}
          </div>
        </motion.div>

        {/* New Arrivals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                Шинэ ирэлтүүд
              </h2>
              <p className="mt-2 text-muted-foreground">
                Танд зориулсан шинэхэн сонголтууд
              </p>
            </div>
            <Link href="/shop?filter=new">
              <Button variant="ghost" className="gap-2">
                Бүгдийг харах
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {newArrivals.slice(0, 3).map((bouquet, index) => (
              <BouquetCard key={bouquet.id} bouquet={bouquet} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
