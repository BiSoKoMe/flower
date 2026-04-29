"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function SeasonalBanner() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-accent p-8 sm:p-12 lg:p-16"
        >
          {/* Background decorations */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          </div>

          <div className="relative z-10 max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="inline-block px-4 py-1.5 mb-4 text-sm font-medium bg-white/20 text-white rounded-full"
            >
              2026 оны хаврын цуглуулга
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white text-balance"
            >
              Шинэхэн цэцгүүдээр улирлыг тэмдэглээрэй
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-4 text-lg text-white/90 max-w-lg text-pretty"
            >
              Алтанзул, пион цэцэг болон улирлын сонгодог сонголтуудтай гар аргаар
              бэлтгэсэн хаврын зохиомжуудаа танилцуулъя. Ямар ч орон зайг
              гэрэлтүүлэхэд төгс.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link href="/shop?category=spring">
                <Button
                  size="lg"
                  className="rounded-full bg-white text-primary hover:bg-white/90"
                >
                  Хаврын цуглуулгаа үзэх
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/shop">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full border-white/30 text-white hover:bg-white/10"
                >
                  Бүх баглааг харах
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* Floating flower illustration placeholder */}
          <div className="absolute right-0 bottom-0 w-1/3 h-full hidden lg:flex items-end justify-end opacity-20">
            <svg
              viewBox="0 0 200 200"
              className="w-64 h-64 text-white"
              fill="currentColor"
            >
              <path d="M100 0C100 55.228 55.228 100 0 100C55.228 100 100 144.772 100 200C100 144.772 144.772 100 200 100C144.772 100 100 55.228 100 0Z" />
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
