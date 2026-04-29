"use client"

import Link from "next/link"
import { Flower2, Instagram, Facebook, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Footer() {
  const footerLinks = {
    shop: [
      { label: "Бүх баглаанууд", href: "/shop" },
      { label: "Сарнай", href: "/shop?category=roses" },
      { label: "Төрсөн өдөр", href: "/shop?category=birthday" },
      { label: "Ойн баяр", href: "/shop?category=anniversary" },
      { label: "Дээд зэрэглэлийн", href: "/shop?category=luxury" },
    ],
    company: [
      { label: "Бидний тухай", href: "/about" },
      { label: "Манай түүх", href: "/about" },
      { label: "Ажил мэргэжил", href: "/careers" },
      { label: "Хэвлэл", href: "/press" },
    ],
    support: [
      { label: "Холбоо барих", href: "/contact" },
      { label: "Түгээмэл асуултууд", href: "/faq" },
      { label: "Хүргэлтийн мэдээлэл", href: "/delivery" },
      { label: "Захиалга хянах", href: "/order-tracking" },
    ],
  }

  return (
    <footer className="bg-secondary/50 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Flower2 className="h-8 w-8 text-primary" />
              <span className="text-xl font-semibold text-foreground">Цэцэг ба Нахиа</span>
            </Link>
            <p className="text-sm text-muted-foreground mb-6 max-w-sm">
              Байгалиас заяасан гоо сайхныг таны үүдэнд хүргэнэ. Тохиол бүрт зориулан
              хайраар гар урлалтай баглаанууд.
            </p>
            <div className="space-y-3">
              <p className="text-sm font-medium text-foreground">
                Онцгой саналуудад бүртгүүлэх
              </p>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Имэйлээ оруулна уу"
                  className="max-w-xs rounded-full"
                />
                <Button className="rounded-full">Бүртгүүлэх</Button>
              </div>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Дэлгүүр</h3>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Компани</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Дэмжлэг</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Цэцэг ба Нахиа. Бүх эрх хуулиар хамгаалагдсан.
          </p>
          <div className="flex items-center gap-4">
            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Instagram className="h-5 w-5" />
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Facebook className="h-5 w-5" />
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Twitter className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
