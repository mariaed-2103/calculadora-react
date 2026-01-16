"use client"

import React, { useMemo } from "react"
import "./Display.css"

export default function Display({ value }) {
  // Memoiza a classe de tamanho para evitar cálculos desnecessários a cada render
  const sizeClass = useMemo(() => {
    const length = value.toString().length // Garantimos que tratamos o valor como string
    
    if (length <= 6) return "size-lg"
    if (length <= 8) return "size-md"
    if (length <= 10) return "size-sm"
    if (length <= 12) return "size-xs"
    if (length <= 14) return "size-xxs"
    
    return "size-min"
  }, [value])

  return (
    <div className={`display ${sizeClass}`}>
      {value}
    </div>
  )
}