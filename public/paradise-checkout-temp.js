<!-- Checkout
Paradise - Popup
integrado -->
<script src="https://cdn.jsdelivr.net/gh/davidshimjs/qrcodejs/qrcode.min.js"></script>
<script>
(() => {
  // 🔗 Endpoint direto (sem PHP, compatível com Vercel/v0)
  const PROXY_URL = "https://multi.paradisepags.com/api/v1/create_payment.php";
  const CACHE_KEY = "paradise_popup_pix_663f30";

  // 📊 Captura UTM e cookies de rastreamento
  const utms = Object.fromEntries(new URLSearchParams(window.location.search));
  const getCookie = (name) => {
    const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
    return match ? match[2] : null;
  };
  const fbc = getCookie('_fbc');
  const fbp = getCookie('_fbp');
  if (fbc) utms.fbc = fbc;
  if (fbp) utms.fbp = fbp;

  // ⚙️ Configurações do checkout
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
      state: false
    },
    timerMinutes: 5,
    timerBackgroundColor: "#f7432e",
    timerTextColor: "#ffffff",
    amount: 6990,
    directPix: false,
    triggerSelector: ".btn-comprar", // <-- classe do botão que abre o popup
    pixModalTitle: "Pagamento via PIX"
