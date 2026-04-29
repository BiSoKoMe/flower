"use client"

import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import { Search, SlidersHorizontal, X } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BouquetCard } from "@/components/bouquet-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { bouquets, categories, colorOptions, flowerTypes } from "@/lib/data"

export default function ShopPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedColor, setSelectedColor] = useState<string | null>(null)
  const [selectedFlower, setSelectedFlower] = useState<string | null>(null)
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200])
  const [sortBy, setSortBy] = useState("featured")
  const [showFilters, setShowFilters] = useState(false)

  const filteredBouquets = useMemo(() => {
    let result = [...bouquets]

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(
        (b) =>
          b.name.toLowerCase().includes(query) ||
          b.description.toLowerCase().includes(query) ||
          b.flowers.some((f) => f.toLowerCase().includes(query))
      )
    }

    // Category filter
    if (selectedCategory) {
      result = result.filter((b) => b.category === selectedCategory)
    }

    // Color filter
    if (selectedColor) {
      result = result.filter((b) => b.colors.includes(selectedColor))
    }

    // Flower type filter
    if (selectedFlower) {
      result = result.filter((b) =>
        b.flowers.some((f) => f.toLowerCase().includes(selectedFlower.toLowerCase()))
      )
    }

    // Price filter
    result = result.filter((b) => b.price >= priceRange[0] && b.price <= priceRange[1])

    // Sort
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        result.sort((a, b) => b.price - a.price)
        break
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name))
        break
      case "popular":
        result.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0))
        break
      default:
        // featured - show popular first, then new
        result.sort((a, b) => {
          if (a.popular && !b.popular) return -1
          if (!a.popular && b.popular) return 1
          if (a.new && !b.new) return -1
          if (!a.new && b.new) return 1
          return 0
        })
    }

    return result
  }, [searchQuery, selectedCategory, selectedColor, selectedFlower, priceRange, sortBy])

  const clearFilters = () => {
    setSelectedCategory(null)
    setSelectedColor(null)
    setSelectedFlower(null)
    setPriceRange([0, 200])
    setSearchQuery("")
  }

  const hasActiveFilters =
    selectedCategory || selectedColor || selectedFlower || searchQuery || priceRange[0] > 0 || priceRange[1] < 200

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground"
            >
              Манай цуглуулгыг үзээрэй
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-4 text-muted-foreground max-w-2xl mx-auto"
            >
              Тохиол бүрт зориулсан гар урлалтай баглаануудыг нээж үзээрэй
            </motion.p>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          {/* Search and Filter Bar */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Баглаа, цэцэг хайх..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 rounded-full"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="rounded-full gap-2"
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontal className="h-4 w-4" />
                Шүүлтүүрүүд
                {hasActiveFilters && (
                  <span className="h-2 w-2 rounded-full bg-primary" />
                )}
              </Button>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 rounded-full border border-input bg-background text-sm"
              >
                <option value="featured">Онцлох</option>
                <option value="popular">Хамгийн алдартай</option>
                <option value="price-low">Үнэ: Багаас их рүү</option>
                <option value="price-high">Үнэ: Ихээс бага руу</option>
                <option value="name">Нэр: А-Я</option>
              </select>
            </div>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8 p-6 rounded-2xl bg-card border border-border"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">Шүүлтүүрүүд</h3>
                {hasActiveFilters && (
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    Бүгдийг цэвэрлэх
                  </Button>
                )}
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Category */}
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Ангилал
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() =>
                          setSelectedCategory(selectedCategory === cat.id ? null : cat.id)
                        }
                        className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                          selectedCategory === cat.id
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                        }`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color */}
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Өнгө
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {colorOptions.map((color) => (
                      <button
                        key={color.value}
                        onClick={() =>
                          setSelectedColor(selectedColor === color.value ? null : color.value)
                        }
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm transition-colors ${
                          selectedColor === color.value
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                        }`}
                      >
                        <span
                          className="w-3 h-3 rounded-full border border-border"
                          style={{ backgroundColor: color.hex }}
                        />
                        {color.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Flower Type */}
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Цэцгийн төрөл
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {flowerTypes.slice(0, 6).map((flower) => (
                      <button
                        key={flower}
                        onClick={() =>
                          setSelectedFlower(selectedFlower === flower ? null : flower)
                        }
                        className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                          selectedFlower === flower
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                        }`}
                      >
                        {flower}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Үнийн хүрээ
                  </label>
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      placeholder="Мин"
                      value={priceRange[0]}
                      onChange={(e) =>
                        setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])
                      }
                      className="w-24"
                    />
                    <span className="text-muted-foreground">-</span>
                    <Input
                      type="number"
                      placeholder="Макс"
                      value={priceRange[1]}
                      onChange={(e) =>
                        setPriceRange([priceRange[0], parseInt(e.target.value) || 200])
                      }
                      className="w-24"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Active Filters Tags */}
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2 mb-6">
              {selectedCategory && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
                  {categories.find((c) => c.id === selectedCategory)?.name}
                  <button onClick={() => setSelectedCategory(null)}>
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
              {selectedColor && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
                  {colorOptions.find((c) => c.value === selectedColor)?.name}
                  <button onClick={() => setSelectedColor(null)}>
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
              {selectedFlower && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
                  {selectedFlower}
                  <button onClick={() => setSelectedFlower(null)}>
                    <X className="h-3 w-3" />
                  </button>
                </span>
              )}
            </div>
          )}

          {/* Results Count */}
          <p className="text-sm text-muted-foreground mb-6">
            {filteredBouquets.length} баглаа олдлоо
          </p>

          {/* Bouquet Grid */}
          {filteredBouquets.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredBouquets.map((bouquet, index) => (
                <BouquetCard key={bouquet.id} bouquet={bouquet} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-lg text-muted-foreground">Баглаа олдсонгүй</p>
              <Button variant="outline" className="mt-4" onClick={clearFilters}>
                Шүүлтүүрийг цэвэрлэх
              </Button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
