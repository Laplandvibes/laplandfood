// Suomikaupan mainoksen tekstit 11 vieraalla kielellä ja tuotteet (käännetty 21.12.2026,
// tuotteet tarkistettu suomikauppa.fi-kaupasta; hintoja ei näytetä, koska Daisycon-syöte
// palauttaa HTTP 204). Alkuperäiset tuotekuvat valkoisella laatalla, Daisycon-ehto 2.6.
import type { RailLang } from '../shared/ads/ProductRail'
import type { SuomikauppaCopy } from '../shared/ads/KampanjaKortti'

export const SUOMIKAUPPA_COPY_BY_LANG: Partial<Record<RailLang, SuomikauppaCopy>> = {
  "en": {
    "headline": "Finland, by post.",
    "body": "Cloudberry jam is what our readers click most. Suomikauppa, a Finnish online grocer, ships it abroad, and the chocolate fits in the same box.",
    "cta": "Fill your box",
    "note": "Minimum order 35 €. DHL Express takes 1 to 3 working days within Europe. We earn a commission if you order through this link.",
    "items": [
      {
        "sku": "finnish-flavours-lakkahillo-250g",
        "title": "Cloudberry jam",
        "meta": "Finnish Flavours, 250 g",
        "url": "https://suomikauppa.fi/products/finnish-flavours-suomalainen-premium-lakkahillo-250g",
        "image": "/images/ads/suomikauppa/lakkahillo.png"
      },
      {
        "sku": "karl-fazer-maitosuklaa-180g",
        "title": "Milk chocolate",
        "meta": "Karl Fazer, 180 g",
        "url": "https://suomikauppa.fi/products/karl-fazer-maitosuklaa-suklaalevy-180g",
        "image": "/images/ads/suomikauppa/maitosuklaa.jpg"
      },
      {
        "sku": "muurla-muumi-lahjat-37dl",
        "title": "Moomin mug",
        "meta": "Muurla, 3.7 dl",
        "url": "https://suomikauppa.fi/products/muurla-muumi-lahjat-emalimuki-3-7dl",
        "image": "/images/ads/suomikauppa/muumimuki.png"
      },
      {
        "sku": "halva-salmiakkikalat-230g",
        "title": "Salmiakki fish",
        "meta": "Halva, 230 g",
        "url": "https://suomikauppa.fi/products/halva-salmiakkikalat-230g",
        "image": "/images/ads/suomikauppa/salmiakkikalat.jpg"
      }
    ]
  },
  "de": {
    "headline": "Finnland per Post.",
    "body": "Moltebeermarmelade klicken unsere Leser am häufigsten. Suomikauppa, ein finnischer Online-Lebensmittelhändler, verschickt sie ins Ausland, und die Schokolade passt in dasselbe Paket.",
    "cta": "Kiste füllen",
    "note": "Mindestbestellwert 35 €. DHL Express braucht innerhalb Europas 1 bis 3 Werktage. Wir erhalten eine Provision, wenn Sie über diesen Link bestellen.",
    "items": [
      {
        "sku": "finnish-flavours-lakkahillo-250g",
        "title": "Moltebeermarmelade",
        "meta": "Finnish Flavours, 250 g",
        "url": "https://suomikauppa.fi/products/finnish-flavours-suomalainen-premium-lakkahillo-250g",
        "image": "/images/ads/suomikauppa/lakkahillo.png"
      },
      {
        "sku": "karl-fazer-maitosuklaa-180g",
        "title": "Vollmilchschokolade",
        "meta": "Karl Fazer, 180 g",
        "url": "https://suomikauppa.fi/products/karl-fazer-maitosuklaa-suklaalevy-180g",
        "image": "/images/ads/suomikauppa/maitosuklaa.jpg"
      },
      {
        "sku": "muurla-muumi-lahjat-37dl",
        "title": "Mumin-Tasse",
        "meta": "Muurla, 3.7 dl",
        "url": "https://suomikauppa.fi/products/muurla-muumi-lahjat-emalimuki-3-7dl",
        "image": "/images/ads/suomikauppa/muumimuki.png"
      },
      {
        "sku": "halva-salmiakkikalat-230g",
        "title": "Salmiakki-Fisch",
        "meta": "Halva, 230 g",
        "url": "https://suomikauppa.fi/products/halva-salmiakkikalat-230g",
        "image": "/images/ads/suomikauppa/salmiakkikalat.jpg"
      }
    ]
  },
  "ja": {
    "headline": "フィンランドを、郵便で。",
    "body": "読者が最もよくクリックするのはクラウドベリージャムです。フィンランドのオンライン食品店Suomikauppaが海外へお届けし、チョコレートも同じ箱に入ります。",
    "cta": "箱に詰める",
    "note": "最低注文額は35 €です。DHL Expressならヨーロッパ内に1〜3営業日で届きます。このリンクからご注文いただくと、私たちに手数料が入ります。",
    "items": [
      {
        "sku": "finnish-flavours-lakkahillo-250g",
        "title": "クラウドベリージャム",
        "meta": "Finnish Flavours, 250 g",
        "url": "https://suomikauppa.fi/products/finnish-flavours-suomalainen-premium-lakkahillo-250g",
        "image": "/images/ads/suomikauppa/lakkahillo.png"
      },
      {
        "sku": "karl-fazer-maitosuklaa-180g",
        "title": "ミルクチョコレート",
        "meta": "Karl Fazer, 180 g",
        "url": "https://suomikauppa.fi/products/karl-fazer-maitosuklaa-suklaalevy-180g",
        "image": "/images/ads/suomikauppa/maitosuklaa.jpg"
      },
      {
        "sku": "muurla-muumi-lahjat-37dl",
        "title": "ムーミンマグ",
        "meta": "Muurla, 3.7 dl",
        "url": "https://suomikauppa.fi/products/muurla-muumi-lahjat-emalimuki-3-7dl",
        "image": "/images/ads/suomikauppa/muumimuki.png"
      },
      {
        "sku": "halva-salmiakkikalat-230g",
        "title": "サルミアッキフィッシュ",
        "meta": "Halva, 230 g",
        "url": "https://suomikauppa.fi/products/halva-salmiakkikalat-230g",
        "image": "/images/ads/suomikauppa/salmiakkikalat.jpg"
      }
    ]
  },
  "es": {
    "headline": "Finlandia por correo.",
    "body": "La mermelada de mora ártica es el producto en el que más hacen clic nuestros lectores. Suomikauppa, una tienda de alimentación finlandesa en línea, la envía al extranjero y el chocolate cabe en la misma caja.",
    "cta": "Llene su caja",
    "note": "Pedido mínimo 35 €. DHL Express tarda de 1 a 3 días laborables dentro de Europa. Ganamos una comisión si hace el pedido a través de este enlace.",
    "items": [
      {
        "sku": "finnish-flavours-lakkahillo-250g",
        "title": "Mermelada de mora ártica",
        "meta": "Finnish Flavours, 250 g",
        "url": "https://suomikauppa.fi/products/finnish-flavours-suomalainen-premium-lakkahillo-250g",
        "image": "/images/ads/suomikauppa/lakkahillo.png"
      },
      {
        "sku": "karl-fazer-maitosuklaa-180g",
        "title": "Chocolate con leche",
        "meta": "Karl Fazer, 180 g",
        "url": "https://suomikauppa.fi/products/karl-fazer-maitosuklaa-suklaalevy-180g",
        "image": "/images/ads/suomikauppa/maitosuklaa.jpg"
      },
      {
        "sku": "muurla-muumi-lahjat-37dl",
        "title": "Taza Moomin",
        "meta": "Muurla, 3.7 dl",
        "url": "https://suomikauppa.fi/products/muurla-muumi-lahjat-emalimuki-3-7dl",
        "image": "/images/ads/suomikauppa/muumimuki.png"
      },
      {
        "sku": "halva-salmiakkikalat-230g",
        "title": "Pescaditos de salmiakki",
        "meta": "Halva, 230 g",
        "url": "https://suomikauppa.fi/products/halva-salmiakkikalat-230g",
        "image": "/images/ads/suomikauppa/salmiakkikalat.jpg"
      }
    ]
  },
  "pt-BR": {
    "headline": "Finlândia pelo correio.",
    "body": "A geleia de cloudberry é o produto em que nossos leitores mais clicam. A Suomikauppa, uma mercearia finlandesa online, envia para o exterior, e o chocolate cabe na mesma caixa.",
    "cta": "Monte sua caixa",
    "note": "Pedido mínimo de 35 €. A DHL Express leva de 1 a 3 dias úteis dentro da Europa. Recebemos uma comissão se você fizer o pedido por este link.",
    "items": [
      {
        "sku": "finnish-flavours-lakkahillo-250g",
        "title": "Geleia de cloudberry",
        "meta": "Finnish Flavours, 250 g",
        "url": "https://suomikauppa.fi/products/finnish-flavours-suomalainen-premium-lakkahillo-250g",
        "image": "/images/ads/suomikauppa/lakkahillo.png"
      },
      {
        "sku": "karl-fazer-maitosuklaa-180g",
        "title": "Chocolate ao leite",
        "meta": "Karl Fazer, 180 g",
        "url": "https://suomikauppa.fi/products/karl-fazer-maitosuklaa-suklaalevy-180g",
        "image": "/images/ads/suomikauppa/maitosuklaa.jpg"
      },
      {
        "sku": "muurla-muumi-lahjat-37dl",
        "title": "Caneca Moomin",
        "meta": "Muurla, 3.7 dl",
        "url": "https://suomikauppa.fi/products/muurla-muumi-lahjat-emalimuki-3-7dl",
        "image": "/images/ads/suomikauppa/muumimuki.png"
      },
      {
        "sku": "halva-salmiakkikalat-230g",
        "title": "Peixinhos de salmiakki",
        "meta": "Halva, 230 g",
        "url": "https://suomikauppa.fi/products/halva-salmiakkikalat-230g",
        "image": "/images/ads/suomikauppa/salmiakkikalat.jpg"
      }
    ]
  },
  "zh-CN": {
    "headline": "把芬兰寄到家。",
    "body": "读者点得最多的是云莓果酱。芬兰网上食品店 Suomikauppa 可以寄到国外，巧克力也能一起装进同一个箱子。",
    "cta": "装满箱子",
    "note": "最低订单金额 35 €。DHL Express 在欧洲境内 1 至 3 个工作日送达。通过此链接下单，我们会获得佣金。",
    "items": [
      {
        "sku": "finnish-flavours-lakkahillo-250g",
        "title": "云莓果酱",
        "meta": "Finnish Flavours, 250 g",
        "url": "https://suomikauppa.fi/products/finnish-flavours-suomalainen-premium-lakkahillo-250g",
        "image": "/images/ads/suomikauppa/lakkahillo.png"
      },
      {
        "sku": "karl-fazer-maitosuklaa-180g",
        "title": "牛奶巧克力",
        "meta": "Karl Fazer, 180 g",
        "url": "https://suomikauppa.fi/products/karl-fazer-maitosuklaa-suklaalevy-180g",
        "image": "/images/ads/suomikauppa/maitosuklaa.jpg"
      },
      {
        "sku": "muurla-muumi-lahjat-37dl",
        "title": "姆明马克杯",
        "meta": "Muurla, 3.7 dl",
        "url": "https://suomikauppa.fi/products/muurla-muumi-lahjat-emalimuki-3-7dl",
        "image": "/images/ads/suomikauppa/muumimuki.png"
      },
      {
        "sku": "halva-salmiakkikalat-230g",
        "title": "咸甘草鱼糖",
        "meta": "Halva, 230 g",
        "url": "https://suomikauppa.fi/products/halva-salmiakkikalat-230g",
        "image": "/images/ads/suomikauppa/salmiakkikalat.jpg"
      }
    ]
  },
  "ko": {
    "headline": "핀란드를 우편으로.",
    "body": "독자들이 가장 많이 클릭하는 것은 클라우드베리 잼입니다. 핀란드 온라인 식료품점 Suomikauppa가 해외로 보내며, 초콜릿도 같은 상자에 담깁니다.",
    "cta": "상자 채우기",
    "note": "최소 주문 금액 35 €. DHL Express는 유럽 내에서 1~3영업일이 걸립니다. 이 링크로 주문하시면 저희가 수수료를 받습니다.",
    "items": [
      {
        "sku": "finnish-flavours-lakkahillo-250g",
        "title": "클라우드베리 잼",
        "meta": "Finnish Flavours, 250 g",
        "url": "https://suomikauppa.fi/products/finnish-flavours-suomalainen-premium-lakkahillo-250g",
        "image": "/images/ads/suomikauppa/lakkahillo.png"
      },
      {
        "sku": "karl-fazer-maitosuklaa-180g",
        "title": "밀크 초콜릿",
        "meta": "Karl Fazer, 180 g",
        "url": "https://suomikauppa.fi/products/karl-fazer-maitosuklaa-suklaalevy-180g",
        "image": "/images/ads/suomikauppa/maitosuklaa.jpg"
      },
      {
        "sku": "muurla-muumi-lahjat-37dl",
        "title": "무민 머그컵",
        "meta": "Muurla, 3.7 dl",
        "url": "https://suomikauppa.fi/products/muurla-muumi-lahjat-emalimuki-3-7dl",
        "image": "/images/ads/suomikauppa/muumimuki.png"
      },
      {
        "sku": "halva-salmiakkikalat-230g",
        "title": "살미아키 피시",
        "meta": "Halva, 230 g",
        "url": "https://suomikauppa.fi/products/halva-salmiakkikalat-230g",
        "image": "/images/ads/suomikauppa/salmiakkikalat.jpg"
      }
    ]
  },
  "fr": {
    "headline": "La Finlande par la poste.",
    "body": "La confiture de plaquebières est le produit que nos lecteurs cliquent le plus. Suomikauppa, une épicerie finlandaise en ligne, l'envoie à l'étranger, et le chocolat tient dans le même colis.",
    "cta": "Remplir ma boîte",
    "note": "Commande minimale 35 €. DHL Express livre en 1 à 3 jours ouvrés en Europe. Nous recevons une commission si vous commandez via ce lien.",
    "items": [
      {
        "sku": "finnish-flavours-lakkahillo-250g",
        "title": "Confiture de plaquebières",
        "meta": "Finnish Flavours, 250 g",
        "url": "https://suomikauppa.fi/products/finnish-flavours-suomalainen-premium-lakkahillo-250g",
        "image": "/images/ads/suomikauppa/lakkahillo.png"
      },
      {
        "sku": "karl-fazer-maitosuklaa-180g",
        "title": "Chocolat au lait",
        "meta": "Karl Fazer, 180 g",
        "url": "https://suomikauppa.fi/products/karl-fazer-maitosuklaa-suklaalevy-180g",
        "image": "/images/ads/suomikauppa/maitosuklaa.jpg"
      },
      {
        "sku": "muurla-muumi-lahjat-37dl",
        "title": "Mug Moomin",
        "meta": "Muurla, 3.7 dl",
        "url": "https://suomikauppa.fi/products/muurla-muumi-lahjat-emalimuki-3-7dl",
        "image": "/images/ads/suomikauppa/muumimuki.png"
      },
      {
        "sku": "halva-salmiakkikalat-230g",
        "title": "Poissons au salmiakki",
        "meta": "Halva, 230 g",
        "url": "https://suomikauppa.fi/products/halva-salmiakkikalat-230g",
        "image": "/images/ads/suomikauppa/salmiakkikalat.jpg"
      }
    ]
  },
  "it": {
    "headline": "La Finlandia via posta.",
    "body": "La marmellata di camemori è il prodotto più cliccato dai nostri lettori. Suomikauppa, una drogheria finlandese online, la spedisce all'estero, e il cioccolato trova posto nella stessa scatola.",
    "cta": "Riempia la scatola",
    "note": "Ordine minimo 35 €. DHL Express consegna in 1–3 giorni lavorativi in Europa. Riceviamo una commissione se ordina tramite questo link.",
    "items": [
      {
        "sku": "finnish-flavours-lakkahillo-250g",
        "title": "Marmellata di camemori",
        "meta": "Finnish Flavours, 250 g",
        "url": "https://suomikauppa.fi/products/finnish-flavours-suomalainen-premium-lakkahillo-250g",
        "image": "/images/ads/suomikauppa/lakkahillo.png"
      },
      {
        "sku": "karl-fazer-maitosuklaa-180g",
        "title": "Cioccolato al latte",
        "meta": "Karl Fazer, 180 g",
        "url": "https://suomikauppa.fi/products/karl-fazer-maitosuklaa-suklaalevy-180g",
        "image": "/images/ads/suomikauppa/maitosuklaa.jpg"
      },
      {
        "sku": "muurla-muumi-lahjat-37dl",
        "title": "Tazza Moomin",
        "meta": "Muurla, 3.7 dl",
        "url": "https://suomikauppa.fi/products/muurla-muumi-lahjat-emalimuki-3-7dl",
        "image": "/images/ads/suomikauppa/muumimuki.png"
      },
      {
        "sku": "halva-salmiakkikalat-230g",
        "title": "Pesci di salmiakki",
        "meta": "Halva, 230 g",
        "url": "https://suomikauppa.fi/products/halva-salmiakkikalat-230g",
        "image": "/images/ads/suomikauppa/salmiakkikalat.jpg"
      }
    ]
  },
  "nl": {
    "headline": "Finland per post.",
    "body": "Onze lezers klikken het meest op jam van kruipbramen. Suomikauppa, een Finse online supermarkt, verstuurt de jam naar het buitenland, en de chocolade past in dezelfde doos.",
    "cta": "Vul uw doos",
    "note": "Minimale bestelling 35 €. DHL Express doet er binnen Europa 1 tot 3 werkdagen over. Wij ontvangen een commissie als u via deze link bestelt.",
    "items": [
      {
        "sku": "finnish-flavours-lakkahillo-250g",
        "title": "Jam van kruipbramen",
        "meta": "Finnish Flavours, 250 g",
        "url": "https://suomikauppa.fi/products/finnish-flavours-suomalainen-premium-lakkahillo-250g",
        "image": "/images/ads/suomikauppa/lakkahillo.png"
      },
      {
        "sku": "karl-fazer-maitosuklaa-180g",
        "title": "Melkchocolade",
        "meta": "Karl Fazer, 180 g",
        "url": "https://suomikauppa.fi/products/karl-fazer-maitosuklaa-suklaalevy-180g",
        "image": "/images/ads/suomikauppa/maitosuklaa.jpg"
      },
      {
        "sku": "muurla-muumi-lahjat-37dl",
        "title": "Moomins-mok",
        "meta": "Muurla, 3.7 dl",
        "url": "https://suomikauppa.fi/products/muurla-muumi-lahjat-emalimuki-3-7dl",
        "image": "/images/ads/suomikauppa/muumimuki.png"
      },
      {
        "sku": "halva-salmiakkikalat-230g",
        "title": "Salmiakvissen",
        "meta": "Halva, 230 g",
        "url": "https://suomikauppa.fi/products/halva-salmiakkikalat-230g",
        "image": "/images/ads/suomikauppa/salmiakkikalat.jpg"
      }
    ]
  },
  "sv": {
    "headline": "Finland med posten.",
    "body": "Hjortronsylt är det våra läsare klickar mest på. Suomikauppa, en finländsk matbutik på nätet, skickar den utomlands, och chokladen får plats i samma låda.",
    "cta": "Fyll din låda",
    "note": "Minsta order 35 €. DHL Express tar 1 till 3 arbetsdagar inom Europa. Vi får en provision om du beställer via den här länken.",
    "items": [
      {
        "sku": "finnish-flavours-lakkahillo-250g",
        "title": "Hjortronsylt",
        "meta": "Finnish Flavours, 250 g",
        "url": "https://suomikauppa.fi/products/finnish-flavours-suomalainen-premium-lakkahillo-250g",
        "image": "/images/ads/suomikauppa/lakkahillo.png"
      },
      {
        "sku": "karl-fazer-maitosuklaa-180g",
        "title": "Mjölkchoklad",
        "meta": "Karl Fazer, 180 g",
        "url": "https://suomikauppa.fi/products/karl-fazer-maitosuklaa-suklaalevy-180g",
        "image": "/images/ads/suomikauppa/maitosuklaa.jpg"
      },
      {
        "sku": "muurla-muumi-lahjat-37dl",
        "title": "Muminmugg",
        "meta": "Muurla, 3.7 dl",
        "url": "https://suomikauppa.fi/products/muurla-muumi-lahjat-emalimuki-3-7dl",
        "image": "/images/ads/suomikauppa/muumimuki.png"
      },
      {
        "sku": "halva-salmiakkikalat-230g",
        "title": "Salmiakfisk",
        "meta": "Halva, 230 g",
        "url": "https://suomikauppa.fi/products/halva-salmiakkikalat-230g",
        "image": "/images/ads/suomikauppa/salmiakkikalat.jpg"
      }
    ]
  }
}
