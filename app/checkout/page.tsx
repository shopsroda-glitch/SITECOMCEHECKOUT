"use client"

import { useState } from "react"
import { ChevronLeft, CheckCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function CheckoutPage() {
  const [selectedPayment, setSelectedPayment] = useState("pix")

  const handleComprar = () => {
    window.location.href = "https://seguro.pagarseguros.shop/api/public/shopify?product=2218282553154&store=22182"
  }

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex justify-center">
      <div className="w-full max-w-[480px] bg-[#f5f5f5] pb-24">
        {/* Header */}
        <div className="bg-white px-4 py-4 flex items-center gap-3 sticky top-0 z-50 shadow-sm">
          <Link href="/" className="text-gray-700">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-lg font-semibold">Comprar</h1>
        </div>

        {/* Store Info */}
        <div className="bg-white px-4 py-3 flex items-center gap-2 mb-2">
          <Image src="/max-casa-logo.jpg" alt="Loja Oficial" width={20} height={20} className="rounded-full" />
          <span className="text-sm font-medium">Loja Oficial Shopee</span>
          <CheckCircle className="w-4 h-4 text-[#26aa99] fill-current" />
        </div>

        {/* Product Info */}
        <div className="bg-white px-4 py-3 flex gap-3 mb-2">
          <Image src="/1.jpeg" alt="Produto" width={80} height={80} className="rounded-md object-cover" />
          <div className="flex-1">
            <p className="text-sm text-gray-700 line-clamp-2">
              65CM Escorredor de Louça Suspenso Cozinha Kitchen Rack Aço Inox
            </p>
            <div className="flex items-center justify-between mt-2">
              <span className="text-[#ee4d2d] font-semibold">R$69,90</span>
              <span className="text-gray-400 text-sm line-through">R$149,90</span>
              <span className="text-gray-600 text-sm">x1</span>
            </div>
          </div>
        </div>

        {/* Store Coupon */}
        <div className="bg-white px-4 py-3 mb-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-700">Cupom da loja</span>
            <div className="flex items-center gap-1 text-gray-400">
              <span className="text-sm">Selecione ou insira o código</span>
              <ChevronLeft className="w-4 h-4 rotate-180" />
            </div>
          </div>
        </div>

        {/* Message to Seller */}
        <div className="bg-white px-4 py-3 mb-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-700">Mensagem para o vendedor:</span>
            <div className="flex items-center gap-1 text-gray-400">
              <span className="text-sm">Digite aqui</span>
              <ChevronLeft className="w-4 h-4 rotate-180" />
            </div>
          </div>
        </div>

        {/* Shipping Option */}
        <div className="bg-white px-4 py-3 mb-2">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Opção de Envio</span>
            <button className="text-sm text-[#ee4d2d]">Ver Mais</button>
          </div>
          <div className="flex items-center gap-3 p-3 border border-[#26aa99] rounded-lg bg-[#f0faf9]">
            <CheckCircle className="w-5 h-5 text-[#26aa99] flex-shrink-0" />
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium">Entrega Rápida</span>
                <span className="text-sm font-semibold text-[#26aa99]">Grátis</span>
              </div>
              <span className="text-xs text-gray-500">Chega amanhã</span>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-white px-4 py-3 mb-2">
          <div className="text-sm text-gray-600 mb-3">Total de 1 itens</div>
          <div className="flex items-center justify-between">
            <span className="text-base font-semibold">R$69,90</span>
          </div>
        </div>

        {/* Payment Details */}
        <div className="bg-white px-4 py-3 mb-2">
          <h2 className="text-base font-semibold mb-3">Detalhes de Pagamento</h2>

          <div className="space-y-2 mb-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Total dos Produtos</span>
              <span>R$69,90</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Total do Frete</span>
              <span className="text-[#26aa99]">Grátis</span>
            </div>
          </div>

          <div className="border-t pt-3 flex justify-between">
            <span className="font-semibold">Pagamento Total</span>
            <span className="text-lg font-bold text-[#ee4d2d]">R$69,90</span>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white px-4 py-3">
          <h2 className="text-base font-semibold mb-3">Método de Pagamento</h2>

          <div
            className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer ${
              selectedPayment === "pix" ? "border-[#26aa99] bg-[#f0faf9]" : "border-gray-200"
            }`}
            onClick={() => setSelectedPayment("pix")}
          >
            <div className="w-10 h-10 flex items-center justify-center">
              <Image src="/pix-logo.png" alt="PIX" width={40} height={40} className="object-contain" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium">PIX</div>
              <div className="text-xs text-gray-500">Pagamento instantâneo</div>
            </div>
            {selectedPayment === "pix" && <CheckCircle className="w-5 h-5 text-[#26aa99] fill-current" />}
          </div>
        </div>

        {/* Bottom Bar with Total and Comprar Button */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 max-w-[480px] mx-auto">
          <div className="px-4 py-3">
            <div className="flex items-end justify-between mb-3">
              <div>
                <div className="text-xs text-gray-500">Total</div>
                <div className="text-2xl font-bold text-[#ee4d2d]">R$69,90</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-500">Economizou</div>
                <div className="text-sm font-semibold text-[#ee4d2d]">R$80,00</div>
              </div>
            </div>
            <button
              onClick={handleComprar}
              className="w-full bg-[#ee4d2d] text-white font-semibold py-4 rounded-md hover:bg-[#d73211] transition-colors"
            >
              Comprar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
