;(() => {
  const PROXY_URL = "./proxy_663f30.php"
  const CACHE_KEY = "paradise_popup_pix_663f30"
  const utms = Object.fromEntries(new URLSearchParams(window.location.search))

  const getCookie = (name) => {
    const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"))
    return match ? match[2] : null
  }

  const fbc = getCookie("_fbc")
  const fbp = getCookie("_fbp")
  if (fbc) utms.fbc = fbc
  if (fbp) utms.fbp = fbp

  const CHECKOUT = {
    apiToken: "sk_98fa19804598af26252ffd9bace900c112b4d32e406e6eb5e454de68a6f01cec",
    backgroundColor: "#f7432e",
    buttonColor: "#000000",
    buttonText: "Comprar Agora com PIX",
    title: "Escorredor de Louça Suspenso Cozinha Kitchen Rack Aço Inox",
    subtitle: "Pagamento rápido e seguro.",
    fields: {
      name: true,
      email: true,
      phone: false,
      document: false,
      cep: false,
      street: false,
      number: false,
      complement: false,
      neighborhood: false,
      city: false,
      state: false,
    },
    timerMinutes: 5,
    timerBackgroundColor: "#f7432e",
    timerTextColor: "#ffffff",
    amount: 6990,
    directPix: false,
    triggerSelector: ".btn-comprar",
    pixModalTitle: "Pagamento via PIX",
    pixModalCopyButtonText: "Copiar código PIX",
    pixModalBackgroundColor: "#FFFFFF",
    pixModalTextColor: "#1f2937",
    pixModalButtonColor: "#f7432e",
    pixModalButtonTextColor: "#FFFFFF",
    pixModalValueText: "💰 Valor:",
    pixModalExpirationText: "🕒 Válido até:",
    pixModalSecurePaymentText: "Pagamento seguro via PIX",
    pixModalInfoTextColor: "#0f172a",
    pixModalSecurePaymentTextColor: "#000000",
    pixModalInputBackgroundColor: "#f9fafb",
    pixModalInputBorderColor: "#d1d5db",
    pixModalInputTextColor: "#374151",
    pixExpirationMinutes: 5,
    popupTextColor: "#FFFFFF",
    popupSubtitleColor: "#ffffff",
    popupPriceColor: "#ffffff",
    popupInputBackgroundColor: "#000000",
    popupInputBorderColor: "#000000",
    popupInputTextColor: "#ffffff",
    facebookPixelId: "",
    tiktokPixelId: "",
    upsellUrl: "",
    backRedirectUrl: "",
  }

  let timeLeft = CHECKOUT.timerMinutes * 60
  let timerInterval = null

  function formatCurrency(value) {
    return (value / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
  }

  function formatTime(seconds) {
    if (seconds <= 0) return "00:00"
    const m = String(Math.floor(seconds / 60)).padStart(2, "0")
    const s = String(seconds % 60).padStart(2, "0")
    return m + ":" + s
  }

  function createPopup() {
    const popupContainer = document.createElement("div")
    popupContainer.id = "paradise-popup-overlay"
    popupContainer.style.cssText =
      'position:fixed;top:0;left:0;right:0;bottom:0;background-color:rgba(0,0,0,0.7);display:none;align-items:center;justify-content:center;z-index:9999;backdrop-filter:blur(4px);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;'

    let formFieldsHtml = ""
    if (!CHECKOUT.directPix) {
      const inputStyle =
        "width:100%;padding:12px;margin-bottom:10px;border-radius:8px;box-sizing:border-box;background-color: " +
        (CHECKOUT.popupInputBackgroundColor || "#334155") +
        ";border: 1px solid " +
        (CHECKOUT.popupInputBorderColor || "#4b5563") +
        ";color: " +
        (CHECKOUT.popupInputTextColor || "white") +
        ";"
      formFieldsHtml =
        (CHECKOUT.fields.name
          ? '<input type="text" name="name" placeholder="Nome Completo" required style="' + inputStyle + '">'
          : "") +
        (CHECKOUT.fields.email
          ? '<input type="email" name="email" placeholder="Seu Melhor E-mail" required style="' + inputStyle + '">'
          : "") +
        (CHECKOUT.fields.phone
          ? '<input type="tel" name="phone_number" placeholder="Telefone (WhatsApp)" required style="' +
            inputStyle +
            '">'
          : "") +
        (CHECKOUT.fields.document
          ? '<input type="text" name="document" placeholder="000.000.000-00" maxlength="14" required style="' +
            inputStyle +
            '">'
          : "")
    }

    const timerHtml =
      CHECKOUT.timerMinutes > 0
        ? '<div id="paradise-popup-timer" style="font-size:1.25rem;font-weight:bold;margin-bottom:12px;display:inline-block;padding:4px 12px;border-radius:8px;background-color:' +
          (CHECKOUT.timerBackgroundColor || "rgba(255,255,255,0.1)") +
          ";color:" +
          (CHECKOUT.timerTextColor || "white") +
          ';">' +
          formatTime(timeLeft) +
          "</div>"
        : ""

    popupContainer.innerHTML =
      '<div id="paradise-popup-content" style="background-color:' +
      CHECKOUT.backgroundColor +
      ";color:" +
      (CHECKOUT.popupTextColor || "white") +
      ';padding:24px;border-radius:24px;width:90%;max-width:380px;text-align:center;position:relative;box-sizing:border-box;">' +
      '<button id="paradise-popup-close" style="position:absolute;top:10px;right:10px;background:transparent;border:none;color:' +
      (CHECKOUT.popupTextColor || "white") +
      ';font-size:24px;cursor:pointer;line-height:1;">&times;</button>' +
      timerHtml +
      '<h2 style="font-size:1.5rem;font-weight:bold;margin:0 0 4px 0;color:inherit;">' +
      CHECKOUT.title +
      "</h2>" +
      '<p style="color:' +
      (CHECKOUT.popupSubtitleColor || "#cbd5e1") +
      ';font-size:0.875rem;margin:0 0 16px 0;">' +
      CHECKOUT.subtitle +
      "</p>" +
      '<p style="font-size:2rem;font-weight:bold;color:' +
      (CHECKOUT.popupPriceColor || "#14b8a6") +
      ';margin:0 0 16px 0;">' +
      formatCurrency(CHECKOUT.amount) +
      "</p>" +
      '<form id="paradise-popup-form">' +
      formFieldsHtml +
      '<button type="submit" id="paradise-popup-pay-btn" style="width:100%;padding:14px;background-color:' +
      CHECKOUT.buttonColor +
      ';color:white;border:none;border-radius:12px;font-weight:bold;font-size:1rem;cursor:pointer;display:flex;align-items:center;justify-content:center;">' +
      "<span>" +
      CHECKOUT.buttonText +
      "</span>" +
      "</button>" +
      "</form>" +
      "</div>"
    document.body.appendChild(popupContainer)

    popupContainer.addEventListener("click", (e) => {
      if (e.target === popupContainer) closePopup()
    })
    document.getElementById("paradise-popup-close").addEventListener("click", closePopup)
    document.getElementById("paradise-popup-form").addEventListener("submit", handleFormSubmit)

    const docInput = popupContainer.querySelector('input[name="document"]')
    if (docInput) {
      docInput.addEventListener("input", (e) => {
        const value = e.target.value.replace(/\D/g, "")
        let formattedValue = value
        if (value.length > 9) {
          formattedValue = value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4")
        } else if (value.length > 6) {
          formattedValue = value.replace(/(\d{3})(\d{3})(\d{1,3})/, "$1.$2.$3")
        } else if (value.length > 3) {
          formattedValue = value.replace(/(\d{3})(\d{1,3})/, "$1.$2")
        }
        e.target.value = formattedValue
      })
    }
  }

  function startTimer() {
    if (CHECKOUT.timerMinutes <= 0) return
    const timerEl = document.getElementById("paradise-popup-timer")
    if (timerInterval) clearInterval(timerInterval)
    timerInterval = setInterval(() => {
      timeLeft--
      if (timerEl) timerEl.textContent = formatTime(timeLeft)
      if (timeLeft <= 0) {
        clearInterval(timerInterval)
        const payBtn = document.getElementById("paradise-popup-pay-btn")
        if (payBtn) {
          payBtn.disabled = true
          payBtn.style.opacity = "0.5"
          payBtn.textContent = "Oferta Encerrada"
        }
      }
    }, 1000)
  }

  async function handleFormSubmit(e) {
    e.preventDefault()
    const form = e.target
    if (!CHECKOUT.directPix && !form.checkValidity()) {
      form.reportValidity()
      return
    }

    const cachedPix = localStorage.getItem(CACHE_KEY)
    if (cachedPix) {
      const { pixData, expiresAt } = JSON.parse(cachedPix)
      if (new Date().getTime() < expiresAt) {
        console.log("Usando PIX do cache (popup).")
        showPixModal(pixData)
        closePopup(true)
        return
      } else {
        localStorage.removeItem(CACHE_KEY)
      }
    }

    const payButton = document.getElementById("paradise-popup-pay-btn")
    payButton.disabled = true
    payButton.innerHTML =
      '<div style="border: 2px solid #f3f3f3; border-top: 2px solid #fff; border-radius: 50%; width: 18px; height: 18px; animation: spin 1s linear infinite; display: inline-block;"></div><span style="margin-left:8px;">Processando...</span>'

    const customerData = {}
    if (!CHECKOUT.directPix) {
      const elements = form.elements
      for (let i = 0; i < elements.length; i++) {
        if (elements[i].name) {
          customerData[elements[i].name] = elements[i].value
        }
      }
    }

    const payload = {
      customer: customerData,
      utms: utms,
      productHash: CHECKOUT.productHash,
      checkoutUrl: window.location.href,
    }

    try {
      const response = await fetch(PROXY_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const result = await response.json()
      if (!response.ok) {
        throw new Error(result.message || result.error || "Ocorreu um erro.")
      }

      if (result && result.pix && result.pix.pix_qr_code) {
        const expirationMinutes = CHECKOUT.pixExpirationMinutes || 5
        const expiresAt = new Date().getTime() + expirationMinutes * 60 * 1000
        const cacheObject = { pixData: result, expiresAt: expiresAt }
        localStorage.setItem(CACHE_KEY, JSON.stringify(cacheObject))
      }

      showPixModal(result)
      closePopup(true)
    } catch (error) {
      alert("Erro: " + error.message)
      payButton.disabled = false
      const span = payButton.querySelector("span")
      const spinner = payButton.querySelector("div")
      if (span) span.textContent = CHECKOUT.buttonText
      if (spinner) spinner.remove()
    }
  }

  function showPopup() {
    const popup = document.getElementById("paradise-popup-overlay")
    if (!popup) {
      createPopup()
      showPopup()
      return
    }
    popup.style.display = "flex"
    document.body.style.overflow = "hidden"
    timeLeft = CHECKOUT.timerMinutes * 60
    startTimer()

    if (typeof window.ttq === "function" && CHECKOUT.tiktokPixelId) {
      window.ttq.track("InitiateCheckout", {
        content_type: "product",
        content_id: CHECKOUT.productHash,
        value: CHECKOUT.amount / 100,
        currency: "BRL",
      })
    }
  }

  function closePopup(keepTimerState = false) {
    const popup = document.getElementById("paradise-popup-overlay")
    if (popup) popup.style.display = "none"
    document.body.style.overflow = ""
    if (timerInterval) clearInterval(timerInterval)
    if (!keepTimerState) timeLeft = CHECKOUT.timerMinutes * 60
  }

  function startPopupPaymentChecker(hash) {
    if (window._popupPaymentChecker) clearInterval(window._popupPaymentChecker)

    window._popupPaymentChecker = setInterval(async () => {
      try {
        const res = await fetch(
          `https://multi.paradisepags.com/api/v1/check_status.php?hash=${hash}&_=${new Date().getTime()}`,
          {
            headers: { "X-API-Key": CHECKOUT.apiToken },
          },
        )
        const data = await res.json()
        if (data && data.payment_status === "paid") {
          clearInterval(window._popupPaymentChecker)
          localStorage.removeItem(CACHE_KEY)

          if (typeof window.fbq === "function" && CHECKOUT.facebookPixelId) {
            window.fbq("track", "Purchase", { value: CHECKOUT.amount / 100, currency: "BRL" })
          }

          if (typeof window.ttq === "function" && CHECKOUT.tiktokPixelId) {
            window.ttq.track("CompletePayment", {
              content_type: "product",
              content_id: CHECKOUT.productHash,
              value: CHECKOUT.amount / 100,
              currency: "BRL",
            })
          }

          if (CHECKOUT.upsellUrl) {
            const upsellUrl = CHECKOUT.upsellUrl
            const params = new URLSearchParams(utms)
            params.append("fpay", hash)
            params.append("domain", "https://go.paradisepagbr.com")

            const newQueryString = params.toString()
            const finalUrl = upsellUrl + (upsellUrl.includes("?") ? "&" : "?") + newQueryString
            window.location.href = finalUrl
          } else {
            const pixModal = document.querySelector("#paradise-pix-modal")
            if (pixModal) {
              const modalContent = pixModal.querySelector("div")
              if (modalContent)
                modalContent.innerHTML =
                  '<h2 style="font-size:2rem;font-weight:bold;">Pagamento Aprovado!</h2><p>Obrigado!</p>'
            }
          }
        }
      } catch (e) {
        console.error("Popup payment check failed:", e)
      }
    }, 1500)
  }

  function showPixModal(result) {
    let pixModal = document.getElementById("paradise-pix-modal")
    if (pixModal) pixModal.remove()

    const pixCode = result?.pix?.pix_qr_code
    const transactionHash = result?.hash

    let expirationDate = null
    if (CHECKOUT.pixExpirationMinutes > 0) {
      expirationDate = new Date(Date.now() + CHECKOUT.pixExpirationMinutes * 60 * 1000)
    }
    if (!pixCode) return

    pixModal = document.createElement("div")
    pixModal.id = "paradise-pix-modal"
    pixModal.style.cssText =
      "position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.7);z-index:9999;display:flex;justify-content:center;align-items:center;animation:backdropFadeIn 0.3s ease-out forwards; font-family: Inter, sans-serif;"

    const expirationString = expirationDate
      ? new Date(expirationDate)
          .toLocaleString("pt-BR", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          })
          .replace(",", "")
      : "--"

    const modalTitleHTML = CHECKOUT.pixModalTitle
      ? '<h2 style="margin:0 0 16px;font-size:20px;line-height:1.4;color:' +
        (CHECKOUT.pixModalTextColor || "#111827") +
        ';">' +
        CHECKOUT.pixModalTitle +
        "</h2>"
      : ""
    const modalValueHTML = CHECKOUT.pixModalValueText
      ? '<p style="margin:8px 0;">' +
        CHECKOUT.pixModalValueText +
        " <strong>" +
        formatCurrency(CHECKOUT.amount) +
        "</strong></p>"
      : ""
    const modalExpirationHTML = CHECKOUT.pixModalExpirationText
      ? '<p style="margin:8px 0;">' + CHECKOUT.pixModalExpirationText + " <span>" + expirationString + "</span></p>"
      : ""
    const modalSecurePaymentHTML = CHECKOUT.pixModalSecurePaymentText
      ? '<p style="margin:12px 0 0;font-weight:bold;color:' +
        (CHECKOUT.pixModalSecurePaymentTextColor || "#00c27a") +
        ';">' +
        CHECKOUT.pixModalSecurePaymentText +
        "</p>"
      : ""

    pixModal.innerHTML =
      '<div style="background:' +
      (CHECKOUT.pixModalBackgroundColor || "#ffffff") +
      ';padding:32px;border-radius:16px;max-width:380px;width:90%;box-shadow:0 8px 24px rgba(0,0,0,0.2);position:relative;animation:popupSlideIn 0.3s ease-out forwards;text-align: center;">' +
      '<button id="paradise-pix-modal-close" style="position:absolute;top:10px;right:15px;font-size:24px;color:#9ca3af;background:none;border:none;cursor:pointer;">&times;</button>' +
      modalTitleHTML +
      '<div style="display:flex;justify-content:center;margin-bottom:16px;"><div id="paradise-pix-qrcode" style="padding: 4px; background: white; border-radius: 4px; line-height: 0;"></div></div>' +
      '<input id="paradise-pix-code-input" type="text" readonly value="' +
      pixCode +
      '" style="width:100%;box-sizing:border-box;padding:12px;font-size:14px;margin-bottom:12px;border-radius:8px;text-align:center;font-family:monospace;background-color:' +
      (CHECKOUT.pixModalInputBackgroundColor || "#f9fafb") +
      ";border:1px solid " +
      (CHECKOUT.pixModalInputBorderColor || "#d1d5db") +
      ";color:" +
      (CHECKOUT.pixModalInputTextColor || "#374151") +
      ';">' +
      '<button id="paradise-pix-copy-btn" style="border:none;width:100%;padding:14px 20px;border-radius:8px;font-weight:600;font-size:15px;cursor:pointer;transition: filter 0.2s ease;margin-bottom:16px;background:' +
      (CHECKOUT.pixModalButtonColor || "#00c27a") +
      ";color:" +
      (CHECKOUT.pixModalButtonTextColor || "#ffffff") +
      ';">' +
      (CHECKOUT.pixModalCopyButtonText || "Copiar código PIX") +
      "</button>" +
      '<div style="font-size:14px;line-height:1.5;text-align: center;color:' +
      (CHECKOUT.pixModalInfoTextColor || "#0f172a") +
      ';">' +
      modalValueHTML +
      modalExpirationHTML +
      modalSecurePaymentHTML +
      "</div>" +
      "</div>"

    document.body.appendChild(pixModal)

    const qrContainer = document.getElementById("paradise-pix-qrcode")
    if (qrContainer && typeof window.QRCode !== "undefined") {
      new window.QRCode(qrContainer, {
        text: pixCode,
        width: 184,
        height: 184,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: window.QRCode.CorrectLevel.M,
      })
    }

    if (transactionHash) {
      startPopupPaymentChecker(transactionHash)
    }

    const closeAndClear = () => {
      pixModal.remove()
      if (window._popupPaymentChecker) clearInterval(window._popupPaymentChecker)
    }

    pixModal.addEventListener("click", (e) => {
      if (e.target === pixModal) closeAndClear()
    })
    document.getElementById("paradise-pix-modal-close").addEventListener("click", closeAndClear)
    document.getElementById("paradise-pix-copy-btn").addEventListener("click", (e) => {
      const inputField = document.getElementById("paradise-pix-code-input")
      navigator.clipboard.writeText(inputField.value).then(() => {
        const btn = e.target
        const originalText = btn.textContent
        btn.textContent = "Copiado!"
        setTimeout(() => {
          btn.textContent = originalText
        }, 2000)
      })
    })
  }

  async function handleDirectPixGeneration(triggerButton) {
    const cachedPix = localStorage.getItem(CACHE_KEY)
    if (cachedPix) {
      const { pixData, expiresAt } = JSON.parse(cachedPix)
      if (new Date().getTime() < expiresAt) {
        console.log("Usando PIX direto do cache.")
        showPixModal(pixData)
        return
      } else {
        localStorage.removeItem(CACHE_KEY)
      }
    }

    const originalContent = triggerButton.innerHTML
    triggerButton.disabled = true
    triggerButton.innerHTML =
      '<div style="border: 2px solid #f3f3f3; border-top: 2px solid #fff; border-radius: 50%; width: 18px; height: 18px; animation: spin 1s linear infinite; display: inline-block;"></div><span style="margin-left:8px;">Gerando...</span>'

    const payload = {
      customer: {},
      utms: utms,
      productHash: CHECKOUT.productHash,
      checkoutUrl: window.location.href,
    }

    try {
      const response = await fetch(PROXY_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const result = await response.json()
      if (!response.ok) {
        throw new Error(result.message || result.error || "Ocorreu um erro ao gerar PIX.")
      }

      if (result && result.pix && result.pix.pix_qr_code) {
        const expirationMinutes = CHECKOUT.pixExpirationMinutes || 5
        const expiresAt = new Date().getTime() + expirationMinutes * 60 * 1000
        const cacheObject = { pixData: result, expiresAt: expiresAt }
        localStorage.setItem(CACHE_KEY, JSON.stringify(cacheObject))
      }

      showPixModal(result)
    } catch (error) {
      alert("Erro: " + error.message)
    } finally {
      triggerButton.disabled = false
      triggerButton.innerHTML = originalContent
    }
  }

  // Load QRCode library
  const qrScript = document.createElement("script")
  qrScript.src = "https://cdn.jsdelivr.net/gh/davidshimjs/qrcodejs/qrcode.min.js"
  qrScript.async = true
  document.head.appendChild(qrScript)

  // Initialize when DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init)
  } else {
    init()
  }

  function init() {
    const fontLink = document.createElement("link")
    fontLink.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap"
    fontLink.rel = "stylesheet"
    document.head.appendChild(fontLink)

    const style = document.createElement("style")
    style.textContent = `
            @keyframes spin { 
                0% { transform: rotate(0deg); } 
                100% { transform: rotate(360deg); } 
            }
            @keyframes backdropFadeIn { 
                from { opacity: 0; } 
                to { opacity: 1; } 
            }
            @keyframes popupSlideIn { 
                from { opacity: 0; transform: translateY(-20px); } 
                to { opacity: 1; transform: translateY(0); } 
            }
        `
    document.head.appendChild(style)

    if (CHECKOUT.tiktokPixelId) {
      ;((w, d, t) => {
        w.TiktokAnalyticsObject = t
        var ttq = (w[t] = w[t] || [])
        ;(ttq.methods = [
          "page",
          "track",
          "identify",
          "instances",
          "debug",
          "on",
          "off",
          "once",
          "ready",
          "alias",
          "group",
          "enableCookie",
          "disableCookie",
        ]),
          (ttq.setAndDefer = (t, e) => {
            t[e] = () => {
              t.push([e].concat(Array.prototype.slice.call(arguments, 0)))
            }
          })
        for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i])
        ;(ttq.instance = (t) => {
          for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n])
          return e
        }),
          (ttq.load = (e, n) => {
            var i = "https://analytics.tiktok.com/i18n/pixel/events.js"
            ;(ttq._i = ttq._i || {}),
              (ttq._i[e] = []),
              (ttq._i[e]._u = i),
              (ttq._t = ttq._t || {}),
              (ttq._t[e] = +new Date()),
              (ttq._o = ttq._o || {}),
              (ttq._o[e] = n || {})
            var o = document.createElement("script")
            ;(o.type = "text/javascript"), (o.async = !0), (o.src = i + "?sdkid=" + e + "&lib=" + t)
            var a = document.getElementsByTagName("script")[0]
            a.parentNode.insertBefore(o, a)
          })

        ttq.load(CHECKOUT.tiktokPixelId)
        ttq.page()
      })(window, document, "ttq")
    }

    document.querySelectorAll(CHECKOUT.triggerSelector).forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault()
        if (CHECKOUT.directPix) {
          handleDirectPixGeneration(el)
        } else {
          showPopup()
        }
      })
    })
  }
})()
