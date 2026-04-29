"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"
import type { Bouquet, AddOn } from "./data"

export interface CartItem {
  bouquet: Bouquet
  quantity: number
  size: string
  addOns: AddOn[]
  message?: string
}

interface CartContextType {
  items: CartItem[]
  addItem: (item: CartItem) => void
  removeItem: (bouquetId: string, size: string) => void
  updateQuantity: (bouquetId: string, size: string, quantity: number) => void
  clearCart: () => void
  itemCount: number
  subtotal: number
  deliveryFee: number
  total: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  const addItem = useCallback((newItem: CartItem) => {
    setItems((current) => {
      const existingIndex = current.findIndex(
        (item) => item.bouquet.id === newItem.bouquet.id && item.size === newItem.size
      )

      if (existingIndex > -1) {
        const updated = [...current]
        updated[existingIndex].quantity += newItem.quantity
        updated[existingIndex].addOns = [
          ...new Set([...updated[existingIndex].addOns, ...newItem.addOns])
        ]
        return updated
      }

      return [...current, newItem]
    })
  }, [])

  const removeItem = useCallback((bouquetId: string, size: string) => {
    setItems((current) =>
      current.filter((item) => !(item.bouquet.id === bouquetId && item.size === size))
    )
  }, [])

  const updateQuantity = useCallback(
    (bouquetId: string, size: string, quantity: number) => {
      if (quantity <= 0) {
        removeItem(bouquetId, size)
        return
      }

      setItems((current) =>
        current.map((item) =>
          item.bouquet.id === bouquetId && item.size === size
            ? { ...item, quantity }
            : item
        )
      )
    },
    [removeItem]
  )

  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  const subtotal = items.reduce((sum, item) => {
    const sizeData = item.bouquet.sizes.find((s) => s.name === item.size)
    const basePrice = item.bouquet.price * (sizeData?.priceMultiplier || 1)
    const addOnsPrice = item.addOns.reduce((a, addon) => a + addon.price, 0)
    return sum + (basePrice + addOnsPrice) * item.quantity
  }, 0)

  const deliveryFee = subtotal >= 75 ? 0 : 9.99
  const total = subtotal + deliveryFee

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        itemCount,
        subtotal,
        deliveryFee,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
