"use client"

import { useState, useRef } from "react"
import {
  ChevronLeft,
  Search,
  MessageCircle,
  Share2,
  ShoppingCart,
  MoreVertical,
  Star,
  ChevronRight,
  ChevronUp,
  Package,
  Trophy,
  CheckCircle,
} from "lucide-react"
import Image from "next/image"
import Script from "next/script"
import Link from "next/link"

export default function ProductPage() {
  const [currentImage, setCurrentImage] = useState(0)
  const [showFullDescription, setShowFullDescription] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [translateX, setTranslateX] = useState(0)
  const imageContainerRef = useRef<HTMLDivElement>(null)

  const images = ["/1.jpeg", "/2.jpeg", "/3.jpeg", "/4.jpeg", "/5.jpeg", "/6.jpeg", "/7.jpeg"]

  const handleDragStart = (clientX: number) => {
    setIsDragging(true)
    setStartX(clientX)
  }

  const handleDragMove = (clientX: number) => {
    if (!isDragging) return
    const diff = clientX - startX
    setTranslateX(diff)
  }

  const handleDragEnd = () => {
    if (!isDragging) return
    setIsDragging(false)

    if (translateX > 50 && currentImage > 0) {
      setCurrentImage(currentImage - 1)
    } else if (translateX < -50 && currentImage < images.length - 1) {
      setCurrentImage(currentImage + 1)
    }

    setTranslateX(0)
  }

  return (
    <>
      <Script src="https://cdn.jsdelivr.net/gh/davidshimjs/qrcodejs/qrcode.min.js" strategy="beforeInteractive" />
      <Script src="/checkout-popup.js" strategy="lazyOnload" />

      <div className="min-h-screen bg-[#f5f5f5] flex justify-center">
        <div className="w-full max-w-[480px] bg-[#f5f5f5] pb-16 relative">
          {/* Header */}
          <div className="bg-white px-4 py-3 flex items-center gap-3 sticky top-0 z-50 shadow-sm">
            <button className="text-[#ee4d2d]">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div className="flex-1 bg-[#f5f5f5] rounded-sm px-3 py-2 flex items-center gap-2">
              <Search className="w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar mais na Shopee"
                className="bg-transparent text-sm text-gray-400 outline-none flex-1"
              />
            </div>
            <button className="text-[#ee4d2d]">
              <MessageCircle className="w-6 h-6" />
            </button>
            <button className="text-[#ee4d2d]">
              <Share2 className="w-6 h-6" />
            </button>
            <button className="text-[#ee4d2d]">
              <ShoppingCart className="w-6 h-6" />
            </button>
            <button className="text-[#ee4d2d]">
              <MoreVertical className="w-6 h-6" />
            </button>
          </div>

          {/* Product Image Gallery */}
          <div className="bg-white relative overflow-hidden">
            <div
              ref={imageContainerRef}
              className="relative aspect-square cursor-grab active:cursor-grabbing"
              onMouseDown={(e) => handleDragStart(e.clientX)}
              onMouseMove={(e) => handleDragMove(e.clientX)}
              onMouseUp={handleDragEnd}
              onMouseLeave={handleDragEnd}
              onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
              onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
              onTouchEnd={handleDragEnd}
            >
              <div
                className="flex transition-transform duration-200 ease-out h-full"
                style={{
                  transform: `translateX(calc(-${currentImage * 100}% + ${translateX}px))`,
                }}
              >
                {images.map((image, index) => (
                  <div key={index} className="relative min-w-full h-full">
                    <Image
                      src={image || "/placeholder.svg"}
                      alt={`Product ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="absolute bottom-4 right-4 bg-black/60 text-white text-xs px-2 py-1 rounded">
                {currentImage + 1}/{images.length}
              </div>
              {/* Dot indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                {images.map((_, index) => (
                  <div
                    key={index}
                    className={`w-1.5 h-1.5 rounded-full transition-all ${
                      index === currentImage ? "bg-white w-4" : "bg-white/50"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Price Section */}
          <div className="bg-white px-4 py-4 mb-2">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[#ee4d2d] text-3xl font-bold">R$69,90</span>
              <span className="text-gray-400 line-through text-sm">R$149,90</span>
              <span className="bg-[#ee4d2d] text-white text-xs px-1.5 py-0.5 rounded">-53%</span>
            </div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-sm text-gray-600">Em até 12x</span>
              <span className="text-sm font-semibold">R$6,82</span>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </div>
            <h1 className="text-lg leading-tight mb-4">
              65CM Escorredor de Louça Suspenso Cozinha Kitchen Rack Aço Inox
            </h1>

            {/* Delivery Info */}
            <div className="space-y-3">
              <div className="flex items-start gap-3 py-3 border-b border-gray-100">
                <Package className="w-5 h-5 text-[#26aa99] flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[#26aa99] font-semibold text-sm">Chega amanhã</span>
                    <span className="text-gray-600 text-sm">comprando até às 23h59</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#26aa99] font-semibold text-sm">Frete grátis</span>
                    <span className="text-gray-400 line-through text-xs">R$8,00</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0 mt-1" />
              </div>

              <div className="flex items-center gap-3 py-3 border-b border-gray-100">
                <Package className="w-5 h-5 text-gray-600 flex-shrink-0" />
                <div className="flex-1">
                  <span className="text-sm">SParcelado: Em Ate R$6.000</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
              </div>

              <div className="flex items-center gap-3 py-3">
                <Trophy className="w-5 h-5 text-[#ee4d2d] flex-shrink-0" />
                <div className="flex-1">
                  <span className="text-[#ee4d2d] text-sm">Um dos mais vendidos em Escorredor de cozinha</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
              </div>
            </div>
          </div>

          {/* Product Description */}
          <div className="bg-white px-4 py-4 mb-2">
            <div className={`text-sm text-gray-700 leading-relaxed ${!showFullDescription ? "line-clamp-6" : ""}`}>
              <p className="mb-3">A altura do torneira é de até 45cm.</p>
              <p className="mb-3 font-semibold">NÃO NECESSITA DE FUROS NA PAREDE</p>
              <p className="mb-3">MODELO REAL SEGUNDA E TERCEIRA FOTO</p>
              <p className="mb-3">
                Ter uma cozinha bem organizada e limpa é o sonho de todos, e pra isso nossos utensílios lhe ajudarão
                demais.
              </p>
              <p className="mb-3">
                O kit de utensílios Cozinha Modular foi um produto pensado para deixar a sua cozinha mais organizada e
                sofisticada. Possui um compacto escorredor de louças que otimiza muito o espaço em sua cozinha.
              </p>
              <p className="mb-3">
                O visual é moderno, aumenta sua organização, além de ser feito 100% em aço REFORÇADO e com pintura epóxi
                com tratamento antiferrugem e duas opções de cor Preto
              </p>
              <p className="mb-3">Você vai adorar e sua cozinha vai ficar linda!</p>
              <p className="mb-3">Fácil de instalar e montar; Sem precisar furar a parede</p>
              <p className="mb-3">Com pés com ventosas para melhor fixação.</p>
              <p className="mb-3">Fabricado 100% em aço.</p>
              <p className="mb-3">
                Ideal para facilitar sua organização na bancada da cozinha. Não necessita furar, fácil de montar. Auto
                sustentação, com auxílio de "pés" para pôr na bancada da pia. Extensor de altura, para ajustar de à
                55cm. Suporta até 20kg. Pintura epóxi.
              </p>

              <div className="mb-3">
                <p className="font-semibold mb-2">MEDIDAS</p>
                <p>Dimensões: 67 x 55 x 27cm</p>
              </div>

              <div className="mb-3">
                <p className="font-semibold mb-2">CONTEÚDO:</p>
                <p>Kit Cozinha Modular</p>
                <p>8 ganchos</p>
                <p>01 quadro sustentável</p>
                <p>02 extensores de cozinha</p>
                <p>02 pés de sustentação</p>
                <p>01 porta detergente</p>
                <p>01 cesto suspenso</p>
                <p>01 porta talheres</p>
                <p>01 porta pratos</p>
                <p>01 porta tábua</p>
              </div>

              <div>
                <p className="font-semibold mb-2">FICHA TÉCNICA</p>
                <p>Material: 100% Aço</p>
                <p>Cor Preto</p>
              </div>
            </div>

            <button
              onClick={() => setShowFullDescription(!showFullDescription)}
              className="flex items-center justify-center gap-2 w-full mt-4 text-sm text-gray-600"
            >
              {showFullDescription ? "Ver Menos" : "Ver Mais"}
              <ChevronUp className={`w-4 h-4 transition-transform ${showFullDescription ? "" : "rotate-180"}`} />
            </button>
          </div>

          {/* Share Section */}
          <div className="bg-[#2d2d2d] text-white px-4 py-3 mb-2 flex items-center justify-between">
            <span className="text-sm">Você quer compartilhar este produto?</span>
            <button className="border border-white px-4 py-1.5 rounded text-sm">Compartilhar</button>
          </div>

          {/* Reviews Section */}
          <div className="bg-white px-4 py-4 mb-2">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold">4.8</span>
                <Star className="w-5 h-5 fill-[#ee4d2d] text-[#ee4d2d]" />
                <span className="text-sm text-gray-600">Avaliações do produto (2,5mil)</span>
              </div>
              <button className="text-sm text-gray-600 flex items-center gap-1">
                Ver mais
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Review 1 */}
            <div className="border-b border-gray-100 pb-4 mb-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full overflow-hidden relative">
                    <Image src="/profile-1.png" alt="carla_santos" fill className="object-cover" />
                  </div>
                  <span className="text-sm font-semibold">carla_santos</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <span>Útil (342)</span>
                  <Share2 className="w-3 h-3" />
                </div>
              </div>
              <div className="flex gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-[#ee4d2d] text-[#ee4d2d]" />
                ))}
              </div>
              <p className="text-sm text-gray-700 mb-3">
                Produto excelente! Chegou super rápido, muito bem embalado. A qualidade do aço é ótima, bem resistente.
                Organizou completamente minha cozinha. Recomendo demais!
              </p>
              <div className="flex gap-2">
                <div className="relative w-20 h-20 rounded overflow-hidden">
                  <Image src="/review-1-photo-1.png" alt="Review" fill className="object-cover" />
                </div>
                <div className="relative w-20 h-20 rounded overflow-hidden">
                  <Image src="/review-1-photo-2.png" alt="Review" fill className="object-cover" />
                </div>
              </div>
            </div>

            {/* Review 2 */}
            <div className="border-b border-gray-100 pb-4 mb-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full overflow-hidden relative">
                    <Image src="/profile-2.png" alt="mariana_oliveira" fill className="object-cover" />
                  </div>
                  <span className="text-sm font-semibold">mariana_oliveira</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <span>Útil (289)</span>
                  <Share2 className="w-3 h-3" />
                </div>
              </div>
              <div className="flex gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-[#ee4d2d] text-[#ee4d2d]" />
                ))}
              </div>
              <p className="text-sm text-gray-700 mb-3">
                Amei!!! Frete super rápido, chegou antes do prazo. Qualidade impecável, muito resistente. Montagem fácil
                e não precisa furar a parede. Melhor compra que fiz!
              </p>
              <div className="flex gap-2">
                <div className="relative w-20 h-20 rounded overflow-hidden">
                  <Image src="/review-2-photo-1.png" alt="Review" fill className="object-cover" />
                </div>
                <div className="relative w-20 h-20 rounded overflow-hidden">
                  <Image src="/review-2-photo-2.png" alt="Review" fill className="object-cover" />
                </div>
              </div>
            </div>

            {/* Review 3 */}
            <div className="border-b border-gray-100 pb-4 mb-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full overflow-hidden relative">
                    <Image src="/profile-3.png" alt="juliana_costa" fill className="object-cover" />
                  </div>
                  <span className="text-sm font-semibold">juliana_costa</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <span>Útil (215)</span>
                  <Share2 className="w-3 h-3" />
                </div>
              </div>
              <div className="flex gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-[#ee4d2d] text-[#ee4d2d]" />
                ))}
              </div>
              <p className="text-sm text-gray-700 mb-3">
                Perfeito! Entrega rapidíssima, produto de excelente qualidade. O aço é bem grosso e resistente. Cabe
                muita louça e deixou minha cozinha linda e organizada!
              </p>
              <div className="flex gap-2">
                <div className="relative w-20 h-20 rounded overflow-hidden">
                  <Image src="/review-3-photo-1.png" alt="Review" fill className="object-cover" />
                </div>
                <div className="relative w-20 h-20 rounded overflow-hidden">
                  <Image src="/review-3-photo-2.png" alt="Review" fill className="object-cover" />
                </div>
              </div>
            </div>

            {/* Review 4 */}
            <div className="pb-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full overflow-hidden relative">
                    <Image src="/profile-4.png" alt="renata_almeida" fill className="object-cover" />
                  </div>
                  <span className="text-sm font-semibold">renata_almeida</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <span>Útil (198)</span>
                  <Share2 className="w-3 h-3" />
                </div>
              </div>
              <div className="flex gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-[#ee4d2d] text-[#ee4d2d]" />
                ))}
              </div>
              <p className="text-sm text-gray-700 mb-3">
                Maravilhoso! Chegou muito rápido e super bem embalado. A qualidade é excelente, muito resistente mesmo.
                Fácil de montar e ficou perfeito na minha cozinha. Super recomendo!
              </p>
              <div className="flex gap-2">
                <div className="relative w-20 h-20 rounded overflow-hidden">
                  <Image src="/review-4-photo-1.png" alt="Review" fill className="object-cover" />
                </div>
                <div className="relative w-20 h-20 rounded overflow-hidden">
                  <Image src="/review-4-photo-2.png" alt="Review" fill className="object-cover" />
                </div>
              </div>
            </div>
          </div>

          {/* Other Products */}
          <div className="bg-white px-4 py-4 mb-2">
            <button className="flex items-center justify-between w-full">
              <span className="text-sm">Outros produtos avaliados na loja</span>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </button>
          </div>

          {/* Store Info */}
          <div className="bg-white px-4 py-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#ee4d2d] flex items-center justify-center overflow-hidden p-2">
                  <Image
                    src="/shopee-icon.png"
                    alt="Loja Oficial Shopee"
                    width={48}
                    height={48}
                    className="object-contain"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <h3 className="font-semibold">Loja Oficial Shopee</h3>
                    <CheckCircle className="w-4 h-4 text-[#26aa99] fill-[#26aa99]" />
                  </div>
                  <p className="text-xs text-gray-500">Ativo há 5 minutos</p>
                </div>
              </div>
              <button className="border border-[#ee4d2d] text-[#ee4d2d] px-4 py-1.5 rounded text-sm">Ver loja</button>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-lg font-semibold">5,0</div>
                <div className="text-xs text-gray-500">Avaliação</div>
              </div>
              <div>
                <div className="text-lg font-semibold">400mi+</div>
                <div className="text-xs text-gray-500">Produtos vendidos</div>
              </div>
              <div>
                <div className="text-lg font-semibold">87%</div>
                <div className="text-xs text-gray-500">Tempo de resposta</div>
              </div>
            </div>
          </div>

          {/* Bottom Navigation */}
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex z-50 max-w-[480px] mx-auto">
            <button className="flex-1 flex flex-col items-center justify-center py-3 text-[#26aa99]">
              <MessageCircle className="w-6 h-6 mb-1" />
            </button>
            <button className="flex-1 flex flex-col items-center justify-center py-3 text-[#26aa99]">
              <ShoppingCart className="w-6 h-6 mb-1" />
            </button>
            <Link
              href="/checkout"
              className="flex-[2] bg-[#ee4d2d] text-white font-semibold py-3 flex items-center justify-center"
            >
              Fazer Pedido
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
