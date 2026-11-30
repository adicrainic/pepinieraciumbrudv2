// Auto-generated hardcoded catalog & demo data for Pepiniera Ciumbrud Admin Demo Mode
import type { Product } from "@/types/product"
import type { Category } from "@/types/category"
import type { Order } from "@/types/order"
import type { ContactMessage } from "@/types/message"
import type { SiteSettings } from "@/types/settings"

export const DEMO_ADMIN_CATEGORIES: Category[] = [
  {
    "id": 22,
    "name": "Arbuști Fructiferi",
    "slug": "arbusti-fructiferi",
    "description": "Arbuști fructiferi: zmeur, mur, coacăz, afin.",
    "parent": 0,
    "count": 23,
    "image": {
      "id": 137,
      "src": "/demo-uploads/arbusti-fructiferi.jpeg",
      "alt": "Arbuști Fructiferi",
      "name": "arbusti fructiferi"
    }
  },
  {
    "id": 41,
    "name": "Arbuști Ornamentali",
    "slug": "arbusti-ornamentali",
    "description": "Arbuști ornamentali aclimatizați: tuia, ienupăr, buxus, hortensii, plante pentru gard viu.",
    "parent": 0,
    "count": 22,
    "image": {
      "id": 138,
      "src": "/demo-uploads/arbusti-ornamentali.jpeg",
      "alt": "Arbuști Ornamentali",
      "name": "arbusti ornamentali"
    }
  },
  {
    "id": 29,
    "name": "Caiși",
    "slug": "caisi",
    "description": "",
    "parent": 24,
    "count": 3,
    "image": null
  },
  {
    "id": 28,
    "name": "Cireși",
    "slug": "ciresi",
    "description": "",
    "parent": 24,
    "count": 4,
    "image": null
  },
  {
    "id": 37,
    "name": "Coacăz",
    "slug": "coacaz",
    "description": "",
    "parent": 22,
    "count": 5,
    "image": null
  },
  {
    "id": 25,
    "name": "Meri",
    "slug": "meri",
    "description": "",
    "parent": 24,
    "count": 11,
    "image": null
  },
  {
    "id": 31,
    "name": "Nuci Altoiți",
    "slug": "nuci",
    "description": "",
    "parent": 24,
    "count": 1,
    "image": null
  },
  {
    "id": 26,
    "name": "Peri",
    "slug": "peri",
    "description": "",
    "parent": 24,
    "count": 5,
    "image": null
  },
  {
    "id": 30,
    "name": "Piersici",
    "slug": "piersici",
    "description": "",
    "parent": 24,
    "count": 2,
    "image": null
  },
  {
    "id": 24,
    "name": "Pomi Fructiferi",
    "slug": "pomi-fructiferi",
    "description": "",
    "parent": 0,
    "count": 29,
    "image": {
      "id": 141,
      "src": "/demo-uploads/pomi-fructiferi-1.jpeg",
      "alt": "Pomi Fructiferi",
      "name": "pomi fructiferi"
    }
  },
  {
    "id": 27,
    "name": "Pruni",
    "slug": "pruni",
    "description": "",
    "parent": 24,
    "count": 3,
    "image": null
  },
  {
    "id": 32,
    "name": "Trandafiri",
    "slug": "trandafiri",
    "description": "",
    "parent": 0,
    "count": 24,
    "image": {
      "id": 140,
      "src": "/demo-uploads/urcator_alb.jpg",
      "alt": "Trandafiri",
      "name": "urcator_alb"
    }
  },
  {
    "id": 33,
    "name": "Trandafiri Teahibrizi",
    "slug": "teahibrizi",
    "description": "",
    "parent": 32,
    "count": 23,
    "image": null
  },
  {
    "id": 34,
    "name": "Trandafiri Urcători",
    "slug": "urcatori",
    "description": "",
    "parent": 32,
    "count": 1,
    "image": null
  },
  {
    "id": 15,
    "name": "Uncategorized",
    "slug": "uncategorized",
    "description": "",
    "parent": 0,
    "count": 0,
    "image": null
  },
  {
    "id": 35,
    "name": "Zmeur",
    "slug": "zmeur",
    "description": "",
    "parent": 22,
    "count": 5,
    "image": null
  }
]

export const DEMO_ADMIN_PRODUCTS: Product[] = [
  {
    "id": 205,
    "name": "Trandafir Eiffel Tower",
    "slug": "trandafir-eiffel-tower",
    "status": "publish",
    "type": "simple",
    "description": "<p>Eiffel Tower este un trandafir vechi și apreciat, cu tulpini lungi, ideal pentru buchete.</p>",
    "short_description": "<p>Flori mari, roz-argintiu, cu parfum clasic.</p>",
    "sku": "PC-205",
    "price": "26.00",
    "regular_price": "26.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 77,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 32,
        "name": "Trandafiri",
        "slug": "trandafiri"
      },
      {
        "id": 33,
        "name": "Trandafiri Teahibrizi",
        "slug": "teahibrizi"
      }
    ],
    "images": [
      {
        "id": 291,
        "src": "/demo-uploads/trandafir-eiffel-tower.jpg",
        "name": "Trandafir Eiffel Tower",
        "alt": "Trandafir Eiffel Tower"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Roz"
        ],
        "visible": true
      },
      {
        "name": "Parfum",
        "options": [
          "Intens"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "100 - 130 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Octombrie (repetată)"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 204,
    "name": "Trandafir Landora",
    "slug": "trandafir-landora",
    "status": "publish",
    "type": "simple",
    "description": "<p>Landora are flori galben-intens, parfumate discret, ce rezistă bine la ploaie.</p>",
    "short_description": "<p>Flori galben-solar, cu frunziș sănătos.</p>",
    "sku": "PC-204",
    "price": "25.00",
    "regular_price": "25.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 49,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 32,
        "name": "Trandafiri",
        "slug": "trandafiri"
      },
      {
        "id": 33,
        "name": "Trandafiri Teahibrizi",
        "slug": "teahibrizi"
      }
    ],
    "images": [
      {
        "id": 290,
        "src": "/demo-uploads/trandafir-landora.jpg",
        "name": "Trandafir Landora",
        "alt": "Trandafir Landora"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Galben"
        ],
        "visible": true
      },
      {
        "name": "Parfum",
        "options": [
          "Discret"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "80 - 100 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Octombrie (repetată)"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 203,
    "name": "Trandafir Duftwolke (Fragrant Cloud)",
    "slug": "trandafir-duftwolke-fragrant-cloud",
    "status": "publish",
    "type": "simple",
    "description": "<p>Duftwolke este renumit pentru parfumul său intens și pentru flori mari, strălucitoare.</p>",
    "short_description": "<p>Flori corai-roșii cu parfum puternic.</p>",
    "sku": "PC-203",
    "price": "27.00",
    "regular_price": "27.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 24,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 32,
        "name": "Trandafiri",
        "slug": "trandafiri"
      },
      {
        "id": 33,
        "name": "Trandafiri Teahibrizi",
        "slug": "teahibrizi"
      }
    ],
    "images": [
      {
        "id": 289,
        "src": "/demo-uploads/trandafir-duftwolke-fragrant-cloud.jpg",
        "name": "Trandafir Duftwolke (Fragrant Cloud)",
        "alt": "Trandafir Duftwolke (Fragrant Cloud)"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Roșu"
        ],
        "visible": true
      },
      {
        "name": "Parfum",
        "options": [
          "Intens"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "80 - 100 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Octombrie (repetată)"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 202,
    "name": "Trandafir Osiria",
    "slug": "trandafir-osiria",
    "status": "publish",
    "type": "simple",
    "description": "<p>Osiria are un contrast spectaculos între fața roșie și reversul alb al petalelor.</p>",
    "short_description": "<p>Flori roșu-închis cu reversul alb-argintiu.</p>",
    "sku": "PC-202",
    "price": "28.00",
    "regular_price": "28.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 29,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 32,
        "name": "Trandafiri",
        "slug": "trandafiri"
      },
      {
        "id": 33,
        "name": "Trandafiri Teahibrizi",
        "slug": "teahibrizi"
      }
    ],
    "images": [
      {
        "id": 288,
        "src": "/demo-uploads/trandafir-osiria.jpg",
        "name": "Trandafir Osiria",
        "alt": "Trandafir Osiria"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Bicolor"
        ],
        "visible": true
      },
      {
        "name": "Parfum",
        "options": [
          "Moderat"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "80 - 110 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Octombrie (repetată)"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 201,
    "name": "Trandafir Pink Panther",
    "slug": "trandafir-pink-panther",
    "status": "publish",
    "type": "simple",
    "description": "<p>Pink Panther are petale mari, bine umplute, și o tufă echilibrată, ușor de întreținut.</p>",
    "short_description": "<p>Flori roz intens, cu înflorire repetată.</p>",
    "sku": "PC-201",
    "price": "26.00",
    "regular_price": "26.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 50,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 32,
        "name": "Trandafiri",
        "slug": "trandafiri"
      },
      {
        "id": 33,
        "name": "Trandafiri Teahibrizi",
        "slug": "teahibrizi"
      }
    ],
    "images": [
      {
        "id": 287,
        "src": "/demo-uploads/trandafir-pink-panther.jpg",
        "name": "Trandafir Pink Panther",
        "alt": "Trandafir Pink Panther"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Roz"
        ],
        "visible": true
      },
      {
        "name": "Parfum",
        "options": [
          "Moderat"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "90 - 120 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Octombrie (repetată)"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 200,
    "name": "Trandafir Super Star",
    "slug": "trandafir-super-star",
    "status": "publish",
    "type": "simple",
    "description": "<p>Super Star este un soi apreciat pentru culoarea sa unică și floarea elegantă, perfectă pentru tăiat.</p>",
    "short_description": "<p>Clasic portocaliu-vermilion cu flori mari.</p>",
    "sku": "PC-200",
    "price": "25.00",
    "regular_price": "25.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 34,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 32,
        "name": "Trandafiri",
        "slug": "trandafiri"
      },
      {
        "id": 33,
        "name": "Trandafiri Teahibrizi",
        "slug": "teahibrizi"
      }
    ],
    "images": [
      {
        "id": 286,
        "src": "/demo-uploads/trandafir-super-star.jpg",
        "name": "Trandafir Super Star",
        "alt": "Trandafir Super Star"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Portocaliu"
        ],
        "visible": true
      },
      {
        "name": "Parfum",
        "options": [
          "Intens"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "90 - 120 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Octombrie (repetată)"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 199,
    "name": "Trandafir Piccadilly",
    "slug": "trandafir-piccadilly",
    "status": "publish",
    "type": "simple",
    "description": "<p>Piccadilly este viguros, cu înflorire bogată și frunziș verde-închis.</p>",
    "short_description": "<p>Flori roșii cu reversul galben, parfumate ușor.</p>",
    "sku": "PC-199",
    "price": "25.00",
    "regular_price": "25.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 32,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 32,
        "name": "Trandafiri",
        "slug": "trandafiri"
      },
      {
        "id": 33,
        "name": "Trandafiri Teahibrizi",
        "slug": "teahibrizi"
      }
    ],
    "images": [
      {
        "id": 285,
        "src": "/demo-uploads/trandafir-piccadilly.jpg",
        "name": "Trandafir Piccadilly",
        "alt": "Trandafir Piccadilly"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Bicolor"
        ],
        "visible": true
      },
      {
        "name": "Parfum",
        "options": [
          "Discret"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "70 - 90 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Octombrie (repetată)"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 198,
    "name": "Trandafir Kronenbourg",
    "slug": "trandafir-kronenbourg",
    "status": "publish",
    "type": "simple",
    "description": "<p>Kronenbourg schimbă culoarea florii pe parcursul înfloririi, de la roșu la violet-purpuriu.</p>",
    "short_description": "<p>Flori bicolore roșii-galbene, spectaculoase.</p>",
    "sku": "PC-198",
    "price": "26.00",
    "regular_price": "26.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 73,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 32,
        "name": "Trandafiri",
        "slug": "trandafiri"
      },
      {
        "id": 33,
        "name": "Trandafiri Teahibrizi",
        "slug": "teahibrizi"
      }
    ],
    "images": [
      {
        "id": 284,
        "src": "/demo-uploads/trandafir-kronenbourg.jpg",
        "name": "Trandafir Kronenbourg",
        "alt": "Trandafir Kronenbourg"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Bicolor"
        ],
        "visible": true
      },
      {
        "name": "Parfum",
        "options": [
          "Moderat"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "80 - 110 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Octombrie (repetată)"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 197,
    "name": "Trandafir Red Intuition",
    "slug": "trandafir-red-intuition",
    "status": "publish",
    "type": "simple",
    "description": "<p>Red Intuition are petale striate roșu-aprins pe fond crem, un efect decorativ puternic.</p>",
    "short_description": "<p>Flori roșii cu dungi aprinse, foarte originale.</p>",
    "sku": "PC-197",
    "price": "28.00",
    "regular_price": "28.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 57,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 32,
        "name": "Trandafiri",
        "slug": "trandafiri"
      },
      {
        "id": 33,
        "name": "Trandafiri Teahibrizi",
        "slug": "teahibrizi"
      }
    ],
    "images": [
      {
        "id": 283,
        "src": "/demo-uploads/trandafir-red-intuition.jpg",
        "name": "Trandafir Red Intuition",
        "alt": "Trandafir Red Intuition"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Roșu"
        ],
        "visible": true
      },
      {
        "name": "Parfum",
        "options": [
          "Discret"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "90 - 110 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Octombrie (repetată)"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 196,
    "name": "Trandafir Lolita",
    "slug": "trandafir-lolita",
    "status": "publish",
    "type": "simple",
    "description": "<p>Lolita este un trandafir parfumat, cu flori mari, în nuanțe calde de cupru și caise.</p>",
    "short_description": "<p>Flori caise-bronz, foarte elegante.</p>",
    "sku": "PC-196",
    "price": "27.00",
    "regular_price": "27.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 53,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 32,
        "name": "Trandafiri",
        "slug": "trandafiri"
      },
      {
        "id": 33,
        "name": "Trandafiri Teahibrizi",
        "slug": "teahibrizi"
      }
    ],
    "images": [
      {
        "id": 282,
        "src": "/demo-uploads/trandafir-lolita.jpg",
        "name": "Trandafir Lolita",
        "alt": "Trandafir Lolita"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Portocaliu"
        ],
        "visible": true
      },
      {
        "name": "Parfum",
        "options": [
          "Moderat"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "80 - 100 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Octombrie (repetată)"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 195,
    "name": "Trandafir Tropicana",
    "slug": "trandafir-tropicana",
    "status": "publish",
    "type": "simple",
    "description": "<p>Tropicana are flori mari și o culoare vibrantă. Înflorește repetat până toamna târziu.</p>",
    "short_description": "<p>Flori portocaliu-corai, cu parfum fructat.</p>",
    "sku": "PC-195",
    "price": "25.00",
    "regular_price": "25.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 18,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 32,
        "name": "Trandafiri",
        "slug": "trandafiri"
      },
      {
        "id": 33,
        "name": "Trandafiri Teahibrizi",
        "slug": "teahibrizi"
      }
    ],
    "images": [
      {
        "id": 281,
        "src": "/demo-uploads/trandafir-tropicana.jpg",
        "name": "Trandafir Tropicana",
        "alt": "Trandafir Tropicana"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Portocaliu"
        ],
        "visible": true
      },
      {
        "name": "Parfum",
        "options": [
          "Intens"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "90 - 120 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Octombrie (repetată)"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 194,
    "name": "Trandafir Grande Amore",
    "slug": "trandafir-grande-amore",
    "status": "publish",
    "type": "simple",
    "description": "<p>Grande Amore are flori roșu-aprins, mari, cu petale catifelate și frunziș lucios.</p>",
    "short_description": "<p>Trandafir roșu intens, cu înflorire repetată.</p>",
    "sku": "PC-194",
    "price": "26.00",
    "regular_price": "26.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 77,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 32,
        "name": "Trandafiri",
        "slug": "trandafiri"
      },
      {
        "id": 33,
        "name": "Trandafiri Teahibrizi",
        "slug": "teahibrizi"
      }
    ],
    "images": [
      {
        "id": 280,
        "src": "/demo-uploads/trandafir-grande-amore.jpg",
        "name": "Trandafir Grande Amore",
        "alt": "Trandafir Grande Amore"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Roșu"
        ],
        "visible": true
      },
      {
        "name": "Parfum",
        "options": [
          "Moderat"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "80 - 100 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Octombrie (repetată)"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 193,
    "name": "Trandafir Elina",
    "slug": "trandafir-elina",
    "status": "publish",
    "type": "simple",
    "description": "<p>Elina are tufă erectă și flori bine formate. Este un soi robust și foarte apreciat.</p>",
    "short_description": "<p>Flori mari, galben-lămâie, cu înflorire abundentă.</p>",
    "sku": "PC-193",
    "price": "27.00",
    "regular_price": "27.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 68,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 32,
        "name": "Trandafiri",
        "slug": "trandafiri"
      },
      {
        "id": 33,
        "name": "Trandafiri Teahibrizi",
        "slug": "teahibrizi"
      }
    ],
    "images": [
      {
        "id": 279,
        "src": "/demo-uploads/trandafir-elina.jpg",
        "name": "Trandafir Elina",
        "alt": "Trandafir Elina"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Galben"
        ],
        "visible": true
      },
      {
        "name": "Parfum",
        "options": [
          "Discret"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "90 - 120 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Octombrie (repetată)"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 192,
    "name": "Trandafir Papa Meilland",
    "slug": "trandafir-papa-meilland",
    "status": "publish",
    "type": "simple",
    "description": "<p>Papa Meilland are flori roșu-închis cu reflexe negre. Este ideal pentru tăiat și pentru parfumul său intens.</p>",
    "short_description": "<p>Unul dintre cei mai parfumați trandafiri roșii.</p>",
    "sku": "PC-192",
    "price": "27.00",
    "regular_price": "27.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 65,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 32,
        "name": "Trandafiri",
        "slug": "trandafiri"
      },
      {
        "id": 33,
        "name": "Trandafiri Teahibrizi",
        "slug": "teahibrizi"
      }
    ],
    "images": [
      {
        "id": 278,
        "src": "/demo-uploads/trandafir-papa-meilland.jpg",
        "name": "Trandafir Papa Meilland",
        "alt": "Trandafir Papa Meilland"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Roșu"
        ],
        "visible": true
      },
      {
        "name": "Parfum",
        "options": [
          "Intens"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "90 - 110 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Octombrie (repetată)"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 191,
    "name": "Trandafir Chrysler Imperial",
    "slug": "trandafir-chrysler-imperial",
    "status": "publish",
    "type": "simple",
    "description": "<p>Chrysler Imperial formează flori mari, catifelate, cu parfum clasic de trandafir.</p>",
    "short_description": "<p>Soi vechi roșu-închis, intens parfumat.</p>",
    "sku": "PC-191",
    "price": "26.00",
    "regular_price": "26.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 15,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 32,
        "name": "Trandafiri",
        "slug": "trandafiri"
      },
      {
        "id": 33,
        "name": "Trandafiri Teahibrizi",
        "slug": "teahibrizi"
      }
    ],
    "images": [
      {
        "id": 277,
        "src": "/demo-uploads/trandafir-chrysler-imperial.jpg",
        "name": "Trandafir Chrysler Imperial",
        "alt": "Trandafir Chrysler Imperial"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Roșu"
        ],
        "visible": true
      },
      {
        "name": "Parfum",
        "options": [
          "Intens"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "90 - 120 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Octombrie (repetată)"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 190,
    "name": "Trandafir Blue Moon",
    "slug": "trandafir-blue-moon",
    "status": "publish",
    "type": "simple",
    "description": "<p>Blue Moon este un trandafir cu nuanțe rare, apreciat pentru parfum și eleganță. Necesită tratamente preventive.</p>",
    "short_description": "<p>Flori lila-argintii, cu parfum intens de lămâie.</p>",
    "sku": "PC-190",
    "price": "26.00",
    "regular_price": "26.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 44,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 32,
        "name": "Trandafiri",
        "slug": "trandafiri"
      },
      {
        "id": 33,
        "name": "Trandafiri Teahibrizi",
        "slug": "teahibrizi"
      }
    ],
    "images": [
      {
        "id": 276,
        "src": "/demo-uploads/trandafir-blue-moon.jpg",
        "name": "Trandafir Blue Moon",
        "alt": "Trandafir Blue Moon"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Mov / Lila"
        ],
        "visible": true
      },
      {
        "name": "Parfum",
        "options": [
          "Intens"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "80 - 100 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Octombrie (repetată)"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 189,
    "name": "Trandafir Pascali",
    "slug": "trandafir-pascali",
    "status": "publish",
    "type": "simple",
    "description": "<p>Pascali este considerat unul dintre cei mai buni trandafiri albi, cu flori bine formate și rezistente la ploaie.</p>",
    "short_description": "<p>Trandafir alb pur, cu flori elegante.</p>",
    "sku": "PC-189",
    "price": "25.00",
    "regular_price": "25.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 47,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 32,
        "name": "Trandafiri",
        "slug": "trandafiri"
      },
      {
        "id": 33,
        "name": "Trandafiri Teahibrizi",
        "slug": "teahibrizi"
      }
    ],
    "images": [
      {
        "id": 275,
        "src": "/demo-uploads/trandafir-pascali.jpg",
        "name": "Trandafir Pascali",
        "alt": "Trandafir Pascali"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Alb"
        ],
        "visible": true
      },
      {
        "name": "Parfum",
        "options": [
          "Discret"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "80 - 110 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Octombrie (repetată)"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 188,
    "name": "Trandafir Gloria Dei",
    "slug": "trandafir-gloria-dei",
    "status": "publish",
    "type": "simple",
    "description": "<p>Gloria Dei este viguros și bine adaptat grădinilor din România. Înflorește repetat pe tot parcursul verii.</p>",
    "short_description": "<p>Soi clasic cu flori galbene cu nuanțe roz.</p>",
    "sku": "PC-188",
    "price": "25.00",
    "regular_price": "25.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 61,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 32,
        "name": "Trandafiri",
        "slug": "trandafiri"
      },
      {
        "id": 33,
        "name": "Trandafiri Teahibrizi",
        "slug": "teahibrizi"
      }
    ],
    "images": [
      {
        "id": 274,
        "src": "/demo-uploads/trandafir-gloria-dei.jpg",
        "name": "Trandafir Gloria Dei",
        "alt": "Trandafir Gloria Dei"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Galben"
        ],
        "visible": true
      },
      {
        "name": "Parfum",
        "options": [
          "Moderat"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "100 - 120 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Octombrie (repetată)"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 187,
    "name": "Trandafir Mister Lincoln",
    "slug": "trandafir-mister-lincoln",
    "status": "publish",
    "type": "simple",
    "description": "<p>Mister Lincoln formează flori mari, roșu-vișiniu, pe tulpini lungi, perfecte pentru tăiat.</p>",
    "short_description": "<p>Trandafir roșu închis, cu parfum puternic.</p>",
    "sku": "PC-187",
    "price": "26.00",
    "regular_price": "26.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 17,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 32,
        "name": "Trandafiri",
        "slug": "trandafiri"
      },
      {
        "id": 33,
        "name": "Trandafiri Teahibrizi",
        "slug": "teahibrizi"
      }
    ],
    "images": [
      {
        "id": 273,
        "src": "/demo-uploads/trandafir-mister-lincoln.jpg",
        "name": "Trandafir Mister Lincoln",
        "alt": "Trandafir Mister Lincoln"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Roșu"
        ],
        "visible": true
      },
      {
        "name": "Parfum",
        "options": [
          "Intens"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "100 - 130 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Octombrie (repetată)"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 186,
    "name": "Trandafir Double Delight",
    "slug": "trandafir-double-delight",
    "status": "publish",
    "type": "simple",
    "description": "<p>Double Delight are un parfum intens, fructat-picant. Culoarea roșie se intensifică în soare.</p>",
    "short_description": "<p>Flori bicolore, albe cu margine roșie, foarte parfumate.</p>",
    "sku": "PC-186",
    "price": "27.00",
    "regular_price": "27.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 26,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 32,
        "name": "Trandafiri",
        "slug": "trandafiri"
      },
      {
        "id": 33,
        "name": "Trandafiri Teahibrizi",
        "slug": "teahibrizi"
      }
    ],
    "images": [
      {
        "id": 272,
        "src": "/demo-uploads/trandafir-double-delight.jpg",
        "name": "Trandafir Double Delight",
        "alt": "Trandafir Double Delight"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Bicolor"
        ],
        "visible": true
      },
      {
        "name": "Parfum",
        "options": [
          "Intens"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "80 - 110 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Octombrie (repetată)"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 185,
    "name": "Trandafir Black Baccara",
    "slug": "trandafir-black-baccara-2",
    "status": "publish",
    "type": "simple",
    "description": "<p>Black Baccara este un trandafir elegant, cu petale grele, catifelate, ideal pentru buchete. Preferă locuri însorite.</p>",
    "short_description": "<p>Flori de un roșu catifelat, aproape negru.</p>",
    "sku": "PC-185",
    "price": "28.00",
    "regular_price": "28.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 32,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 32,
        "name": "Trandafiri",
        "slug": "trandafiri"
      },
      {
        "id": 33,
        "name": "Trandafiri Teahibrizi",
        "slug": "teahibrizi"
      }
    ],
    "images": [
      {
        "id": 271,
        "src": "/demo-uploads/trandafir-black-baccara.jpg",
        "name": "Trandafir Black Baccara",
        "alt": "Trandafir Black Baccara"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Roșu"
        ],
        "visible": true
      },
      {
        "name": "Parfum",
        "options": [
          "Discret"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "80 - 100 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Octombrie (repetată)"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 184,
    "name": "Trandafir Peace",
    "slug": "trandafir-peace",
    "status": "publish",
    "type": "simple",
    "description": "<p>Peace produce flori mari, de peste 12 cm, pe tulpini viguroase. Este rezistent și rodește repetat din iunie până la îngheț.</p>",
    "short_description": "<p>Trandafir legendar cu flori galben-crem cu margini roz.</p>",
    "sku": "PC-184",
    "price": "25.00",
    "regular_price": "25.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 46,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 32,
        "name": "Trandafiri",
        "slug": "trandafiri"
      },
      {
        "id": 33,
        "name": "Trandafiri Teahibrizi",
        "slug": "teahibrizi"
      }
    ],
    "images": [
      {
        "id": 270,
        "src": "/demo-uploads/trandafir-peace.jpg",
        "name": "Trandafir Peace",
        "alt": "Trandafir Peace"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Galben"
        ],
        "visible": true
      },
      {
        "name": "Parfum",
        "options": [
          "Moderat"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "100 - 120 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Octombrie (repetată)"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 113,
    "name": "Trandafir Urcător Paul&#8217;s Scarlet",
    "slug": "trandafir-urcator-pauls-scarlet",
    "status": "publish",
    "type": "simple",
    "description": "<p>Formează lăstari lungi de 3-4 metri acoperiți cu ciorchini bogați de flori roșu-scarlat strălucitor. Rezistență excelentă la geruri de până la -25°C.</p>",
    "short_description": "<p>Cea mai viguroasă varietate de trandafir cățărător roșu aprins pentru pergole și garduri.</p>",
    "sku": "TRA-URC-112",
    "price": "22.00",
    "regular_price": "22.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 65,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 32,
        "name": "Trandafiri",
        "slug": "trandafiri"
      },
      {
        "id": 34,
        "name": "Trandafiri Urcători",
        "slug": "urcatori"
      }
    ],
    "images": [
      {
        "id": 123,
        "src": "/demo-uploads/urcator_rosu-1.jpg",
        "name": "urcator_rosu",
        "alt": "Trandafir Urcător Paul&#8217;s Scarlet"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Roșu"
        ],
        "visible": true
      },
      {
        "name": "Parfum",
        "options": [
          "Moderat"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "250 - 350 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Iunie - Septembrie"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 105,
    "name": "Trandafir Teahibrid Black Baccara",
    "slug": "trandafir-black-baccara",
    "status": "publish",
    "type": "simple",
    "description": "<p>Trandafir nobil celebru creat de casa Meilland. Florile mari au până la 40 de petale dense, rezistente la ploaie și soare puternic.</p>",
    "short_description": "<p>Cel mai închis trandafir la culoare: petale roșu-vișiniu catifelat cu reflexe negre.</p>",
    "sku": "TRA-TEA-105",
    "price": "18.00",
    "regular_price": "18.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 79,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 32,
        "name": "Trandafiri",
        "slug": "trandafiri"
      },
      {
        "id": 33,
        "name": "Trandafiri Teahibrizi",
        "slug": "teahibrizi"
      }
    ],
    "images": [
      {
        "id": 133,
        "src": "/demo-uploads/morinaye.jpg",
        "name": "morinaye",
        "alt": "Trandafir Teahibrid Black Baccara"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Roșu"
        ],
        "visible": true
      },
      {
        "name": "Parfum",
        "options": [
          "Discret"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "80 - 100 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Octombrie (repetată)"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 226,
    "name": "Cornus Alba Sibirica",
    "slug": "cornus-alba-sibirica",
    "status": "publish",
    "type": "simple",
    "description": "<p>Cornus alba Sibirica este foarte decorativ iarna, cu scoarță roșu-coral. Este rezistent și nepretențios.</p>",
    "short_description": "<p>Lăstari roșii spectaculoși iarna.</p>",
    "sku": "PC-226",
    "price": "7.00",
    "regular_price": "15.00",
    "sale_price": "7.00",
    "stock_status": "instock",
    "stock_quantity": 32,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 41,
        "name": "Arbuști Ornamentali",
        "slug": "arbusti-ornamentali"
      }
    ],
    "images": [
      {
        "id": 312,
        "src": "/demo-uploads/cornus-alba-sibirica.jpg",
        "name": "Cornus Alba Sibirica",
        "alt": "Cornus Alba Sibirica"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Lăstari roșii / Flori albe"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "150 - 250 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Iunie"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1.5 x 1.5 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 225,
    "name": "Lavandă Lavandula Angustifolia Hidcote",
    "slug": "lavanda-lavandula-angustifolia-hidcote",
    "status": "publish",
    "type": "simple",
    "description": "<p>Hidcote este perfectă pentru borduri și grădini aromatice. Preferă soare și sol drenat.</p>",
    "short_description": "<p>Lavandă compactă, cu flori violet-închis parfumate.</p>",
    "sku": "PC-225",
    "price": "12.00",
    "regular_price": "12.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 15,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 41,
        "name": "Arbuști Ornamentali",
        "slug": "arbusti-ornamentali"
      }
    ],
    "images": [
      {
        "id": 311,
        "src": "/demo-uploads/lavanda-lavandula-angustifolia-hidcote.jpg",
        "name": "Lavandă Lavandula Angustifolia Hidcote",
        "alt": "Lavandă Lavandula Angustifolia Hidcote"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Violet-închis"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "40 - 60 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Iunie - August"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "0.4 x 0.4 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 224,
    "name": "Azalea Japonica",
    "slug": "azalea-japonica",
    "status": "publish",
    "type": "simple",
    "description": "<p>Azaleea japoneză preferă sol acid, semiumbră și umiditate constantă. Înflorește primăvara.</p>",
    "short_description": "<p>Arbust cu flori abundente, în nuanțe vii.</p>",
    "sku": "PC-224",
    "price": "24.00",
    "regular_price": "24.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 27,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 41,
        "name": "Arbuști Ornamentali",
        "slug": "arbusti-ornamentali"
      }
    ],
    "images": [
      {
        "id": 310,
        "src": "/demo-uploads/azalea-japonica.jpg",
        "name": "Azalea Japonica",
        "alt": "Azalea Japonica"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Roz-roșu intens"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "60 - 100 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Aprilie - Mai"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "0.8 x 0.8 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 223,
    "name": "Magnolia Stellata",
    "slug": "magnolia-stellata",
    "status": "publish",
    "type": "simple",
    "description": "<p>Magnolia stellata înflorește în martie-aprilie și are un port compact, ideal pentru grădini mici.</p>",
    "short_description": "<p>Magnolie cu flori albe stelate, timpurii.</p>",
    "sku": "PC-223",
    "price": "34.00",
    "regular_price": "34.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 68,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 41,
        "name": "Arbuști Ornamentali",
        "slug": "arbusti-ornamentali"
      }
    ],
    "images": [
      {
        "id": 309,
        "src": "/demo-uploads/magnolia-stellata.jpg",
        "name": "Magnolia Stellata",
        "alt": "Magnolia Stellata"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Alb pur"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "200 - 300 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Martie - Aprilie"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "2.5 x 2.5 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 222,
    "name": "Viburnum Opulus Roseum (Bulgăre de zăpadă)",
    "slug": "viburnum-opulus-roseum-bulgare-de-zapada",
    "status": "publish",
    "type": "simple",
    "description": "<p>Viburnum Roseum înflorește în mai, iar toamna frunzele devin roșii. Este rezistent și longeviv.</p>",
    "short_description": "<p>Inflorescențe albe, sferice, spectaculoase.</p>",
    "sku": "PC-222",
    "price": "18.00",
    "regular_price": "18.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 38,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 41,
        "name": "Arbuști Ornamentali",
        "slug": "arbusti-ornamentali"
      }
    ],
    "images": [
      {
        "id": 308,
        "src": "/demo-uploads/viburnum-opulus-roseum-bulgare-de-zapada.jpg",
        "name": "Viburnum Opulus Roseum (Bulgăre de zăpadă)",
        "alt": "Viburnum Opulus Roseum (Bulgăre de zăpadă)"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Alb (inflorescențe sferice)"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "250 - 350 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Iunie"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "2 x 2 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 221,
    "name": "Deutzia Gracilis",
    "slug": "deutzia-gracilis",
    "status": "publish",
    "type": "simple",
    "description": "<p>Deutzia Gracilis este compactă, nepretențioasă și foarte înfloritoare în mai-iunie.</p>",
    "short_description": "<p>Arbust mic cu flori albe, cascadă.</p>",
    "sku": "PC-221",
    "price": "15.00",
    "regular_price": "15.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 41,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 41,
        "name": "Arbuști Ornamentali",
        "slug": "arbusti-ornamentali"
      }
    ],
    "images": [
      {
        "id": 307,
        "src": "/demo-uploads/deutzia-gracilis.jpg",
        "name": "Deutzia Gracilis",
        "alt": "Deutzia Gracilis"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Alb"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "80 - 120 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Iunie"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1 x 1 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 220,
    "name": "Philadelphus Coronarius (Iasomie)",
    "slug": "philadelphus-coronarius-iasomie",
    "status": "publish",
    "type": "simple",
    "description": "<p>Iasomia este un arbust viguros, ideal pentru grădini rustice și garduri mixte.</p>",
    "short_description": "<p>Flori albe, foarte parfumate, în mai-iunie.</p>",
    "sku": "PC-220",
    "price": "16.00",
    "regular_price": "16.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 27,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 41,
        "name": "Arbuști Ornamentali",
        "slug": "arbusti-ornamentali"
      }
    ],
    "images": [
      {
        "id": 306,
        "src": "/demo-uploads/philadelphus-coronarius-iasomie.jpg",
        "name": "Philadelphus Coronarius (Iasomie)",
        "alt": "Philadelphus Coronarius (Iasomie)"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Alb parfumat"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "200 - 300 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Iunie"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1.5 x 1.5 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 219,
    "name": "Liliac Syringa Vulgaris",
    "slug": "liliac-syringa-vulgaris",
    "status": "publish",
    "type": "simple",
    "description": "<p>Liliacul este cunoscut pentru parfumul său intens. Preferă soare și sol bogat, bine drenat.</p>",
    "short_description": "<p>Arbust parfumat cu flori violet în mai.</p>",
    "sku": "PC-219",
    "price": "20.00",
    "regular_price": "20.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 32,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 41,
        "name": "Arbuști Ornamentali",
        "slug": "arbusti-ornamentali"
      }
    ],
    "images": [
      {
        "id": 305,
        "src": "/demo-uploads/liliac-syringa-vulgaris.jpg",
        "name": "Liliac Syringa Vulgaris",
        "alt": "Liliac Syringa Vulgaris"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Violet parfumat"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "250 - 350 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Aprilie - Mai"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "2 x 2 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 218,
    "name": "Hibiscus Syriacus (Zămoșiță)",
    "slug": "hibiscus-syriacus-zamosita",
    "status": "publish",
    "type": "simple",
    "description": "<p>Hibiscus syriacus rezistă la ger și poate fi condus în formă de tufă sau tulpină.</p>",
    "short_description": "<p>Arbust cu flori mari, de la vară până toamna.</p>",
    "sku": "PC-218",
    "price": "22.00",
    "regular_price": "22.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 56,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 41,
        "name": "Arbuști Ornamentali",
        "slug": "arbusti-ornamentali"
      }
    ],
    "images": [
      {
        "id": 304,
        "src": "/demo-uploads/hibiscus-syriacus-zamosita.jpg",
        "name": "Hibiscus Syriacus (Zămoșiță)",
        "alt": "Hibiscus Syriacus (Zămoșiță)"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Roz-mov"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "180 - 250 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Iulie - Septembrie"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1.5 x 1.5 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 217,
    "name": "Cotoneaster Horizontalis",
    "slug": "cotoneaster-horizontalis",
    "status": "publish",
    "type": "simple",
    "description": "<p>Cotoneaster este potrivit pentru pante și stâncării. Frunzele devin roșii toamna.</p>",
    "short_description": "<p>Arbust târâtor cu fructe roșii toamna.</p>",
    "sku": "PC-217",
    "price": "14.00",
    "regular_price": "14.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 46,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 41,
        "name": "Arbuști Ornamentali",
        "slug": "arbusti-ornamentali"
      }
    ],
    "images": [
      {
        "id": 303,
        "src": "/demo-uploads/cotoneaster-horizontalis.jpg",
        "name": "Cotoneaster Horizontalis",
        "alt": "Cotoneaster Horizontalis"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Fructe roșii / Frunziș verde"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "50 - 80 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Iunie"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1 x 1 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 216,
    "name": "Berberis Thunbergii Atropurpurea",
    "slug": "berberis-thunbergii-atropurpurea",
    "status": "publish",
    "type": "simple",
    "description": "<p>Berberis Atropurpurea este rezistent la secetă și ger, ideal pentru garduri spinoase.</p>",
    "short_description": "<p>Frunziș roșu-purpuriu, foarte decorativ.</p>",
    "sku": "PC-216",
    "price": "15.00",
    "regular_price": "15.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 50,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 41,
        "name": "Arbuști Ornamentali",
        "slug": "arbusti-ornamentali"
      }
    ],
    "images": [
      {
        "id": 302,
        "src": "/demo-uploads/berberis-thunbergii-atropurpurea.jpg",
        "name": "Berberis Thunbergii Atropurpurea",
        "alt": "Berberis Thunbergii Atropurpurea"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Frunziș roșu-purpuriu"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "120 - 150 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Aprilie - Mai"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "0.8 x 0.8 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 215,
    "name": "Buxus Sempervirens (Merișor)",
    "slug": "buxus-sempervirens-merisor",
    "status": "publish",
    "type": "simple",
    "description": "<p>Buxusul poate fi tuns în forme geometrice. Preferă sol drenat și poziții semiumbrite.</p>",
    "short_description": "<p>Arbust veșnic verde pentru garduri și forme tunse.</p>",
    "sku": "PC-215",
    "price": "15.00",
    "regular_price": "15.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 46,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 41,
        "name": "Arbuști Ornamentali",
        "slug": "arbusti-ornamentali"
      }
    ],
    "images": [
      {
        "id": 301,
        "src": "/demo-uploads/buxus-sempervirens-merisor.jpg",
        "name": "Buxus Sempervirens (Merișor)",
        "alt": "Buxus Sempervirens (Merișor)"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Veșnic verde"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "100 - 200 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Aprilie - Mai"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "0.3 x 0.3 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 214,
    "name": "Spiraea Vanhouttei",
    "slug": "spiraea-vanhouttei",
    "status": "publish",
    "type": "simple",
    "description": "<p>Spiraea Vanhouttei este vigurosă și rezistentă. Se folosește în garduri vii și grupuri.</p>",
    "short_description": "<p>Arbust cu flori albe, cascadă, în mai.</p>",
    "sku": "PC-214",
    "price": "13.00",
    "regular_price": "13.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 49,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 41,
        "name": "Arbuști Ornamentali",
        "slug": "arbusti-ornamentali"
      }
    ],
    "images": [
      {
        "id": 300,
        "src": "/demo-uploads/spiraea-vanhouttei.jpg",
        "name": "Spiraea Vanhouttei",
        "alt": "Spiraea Vanhouttei"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Alb (cascadă)"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "150 - 200 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Iunie"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1.2 x 1.2 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 213,
    "name": "Spiraea Japonica Goldflame",
    "slug": "spiraea-japonica-goldflame",
    "status": "publish",
    "type": "simple",
    "description": "<p>Spiraea Goldflame este compactă și decorativă. Frunzele tinere sunt roșiatice, apoi aurii.</p>",
    "short_description": "<p>Frunziș auriu-portocaliu, flori roz de vară.</p>",
    "sku": "PC-213",
    "price": "14.00",
    "regular_price": "14.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 22,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 41,
        "name": "Arbuști Ornamentali",
        "slug": "arbusti-ornamentali"
      }
    ],
    "images": [
      {
        "id": 299,
        "src": "/demo-uploads/spiraea-japonica-goldflame.jpg",
        "name": "Spiraea Japonica Goldflame",
        "alt": "Spiraea Japonica Goldflame"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Flori roz / Frunziș auriu"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "60 - 80 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Iunie - August"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "0.6 x 0.6 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 212,
    "name": "Buddleja Davidii (Liliac de vară)",
    "slug": "buddleja-davidii-liliac-de-vara",
    "status": "publish",
    "type": "simple",
    "description": "<p>Buddleja înflorește din iulie până la îngheț. Preferă soare și sol drenat; se taie primăvara.</p>",
    "short_description": "<p>Arbust cu flori parfumate, atrăgător pentru fluturi.</p>",
    "sku": "PC-212",
    "price": "15.00",
    "regular_price": "15.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 58,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 41,
        "name": "Arbuști Ornamentali",
        "slug": "arbusti-ornamentali"
      }
    ],
    "images": [
      {
        "id": 298,
        "src": "/demo-uploads/buddleja-davidii-liliac-de-vara.jpg",
        "name": "Buddleja Davidii (Liliac de vară)",
        "alt": "Buddleja Davidii (Liliac de vară)"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Mov-violet parfumat"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "200 - 250 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Iulie - Septembrie"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1.5 x 1.5 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 211,
    "name": "Weigela Florida Bristol Ruby",
    "slug": "weigela-florida-bristol-ruby",
    "status": "publish",
    "type": "simple",
    "description": "<p>Weigela înflorește în mai-iunie și atrage albinele. Este rezistentă la ger și ușor de întreținut.</p>",
    "short_description": "<p>Arbust cu flori roșu-rubin, bogat înfloritor.</p>",
    "sku": "PC-211",
    "price": "16.00",
    "regular_price": "16.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 28,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 41,
        "name": "Arbuști Ornamentali",
        "slug": "arbusti-ornamentali"
      }
    ],
    "images": [
      {
        "id": 297,
        "src": "/demo-uploads/weigela-florida-bristol-ruby.jpg",
        "name": "Weigela Florida Bristol Ruby",
        "alt": "Weigela Florida Bristol Ruby"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Roșu-rubin"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "150 - 200 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Mai - Iunie"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1.5 x 1.5 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 210,
    "name": "Forsythia Lynwood",
    "slug": "forsythia-lynwood",
    "status": "publish",
    "type": "simple",
    "description": "<p>Forsythia înflorește înainte de frunze, acoperind tufa cu flori aurii. Este nepretențioasă și rezistentă.</p>",
    "short_description": "<p>Arbust cu flori galbene de primăvară timpurie.</p>",
    "sku": "PC-210",
    "price": "14.00",
    "regular_price": "14.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 39,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 41,
        "name": "Arbuști Ornamentali",
        "slug": "arbusti-ornamentali"
      }
    ],
    "images": [
      {
        "id": 296,
        "src": "/demo-uploads/forsythia-lynwood.jpg",
        "name": "Forsythia Lynwood",
        "alt": "Forsythia Lynwood"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Galben intens"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "200 - 250 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Martie - Aprilie"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1.5 x 1.5 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 209,
    "name": "Hortensia Paniculata Vanille Fraise",
    "slug": "hortensia-paniculata-vanille-fraise",
    "status": "publish",
    "type": "simple",
    "description": "<p>Vanille Fraise are inflorescențe conice, ce trec de la alb la roz-fraga. Este foarte rezistentă.</p>",
    "short_description": "<p>Flori bicolore alb-roz, foarte decorative.</p>",
    "sku": "PC-209",
    "price": "38.00",
    "regular_price": "38.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 16,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 41,
        "name": "Arbuști Ornamentali",
        "slug": "arbusti-ornamentali"
      }
    ],
    "images": [
      {
        "id": 295,
        "src": "/demo-uploads/hortensia-paniculata-vanille-fraise.jpg",
        "name": "Hortensia Paniculata Vanille Fraise",
        "alt": "Hortensia Paniculata Vanille Fraise"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Alb-roz bicolor"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "150 - 200 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Iulie - Octombrie"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1.2 x 1.2 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 208,
    "name": "Hortensia Macrophylla Endless Summer",
    "slug": "hortensia-macrophylla-endless-summer",
    "status": "publish",
    "type": "simple",
    "description": "<p>Endless Summer înflorește pe lăstari vechi și noi. Culoarea florilor depinde de aciditatea solului.</p>",
    "short_description": "<p>Hortensie cu flori roz sau albastre, remontantă.</p>",
    "sku": "PC-208",
    "price": "34.00",
    "regular_price": "34.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 15,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 41,
        "name": "Arbuști Ornamentali",
        "slug": "arbusti-ornamentali"
      }
    ],
    "images": [
      {
        "id": 294,
        "src": "/demo-uploads/hortensia-macrophylla-endless-summer.jpg",
        "name": "Hortensia Macrophylla Endless Summer",
        "alt": "Hortensia Macrophylla Endless Summer"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Roz / Albastru"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "100 - 150 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Iunie - Septembrie"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1 x 1 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 207,
    "name": "Hortensia Limelight",
    "slug": "hortensia-limelight",
    "status": "publish",
    "type": "simple",
    "description": "<p>Limelight este viguroasă, rezistentă la ger, perfectă pentru soare sau semiumbră.</p>",
    "short_description": "<p>Hortensie paniculată cu flori verzi-lime, devenite roz toamna.</p>",
    "sku": "PC-207",
    "price": "36.00",
    "regular_price": "36.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 66,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 41,
        "name": "Arbuști Ornamentali",
        "slug": "arbusti-ornamentali"
      }
    ],
    "images": [
      {
        "id": 293,
        "src": "/demo-uploads/hortensia-limelight.jpg",
        "name": "Hortensia Limelight",
        "alt": "Hortensia Limelight"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Verde-lime / Alb"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "180 - 220 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Iulie - Octombrie"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1.5 x 1.5 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 206,
    "name": "Hortensia Annabelle",
    "slug": "hortensia-annabelle",
    "status": "publish",
    "type": "simple",
    "description": "<p>Annabelle înflorește din iunie până în septembrie și rezistă bine la ger. Preferă semiumbra și solul umed.</p>",
    "short_description": "<p>Hortensie cu inflorescențe uriașe, albe, rotunde.</p>",
    "sku": "PC-206",
    "price": "32.00",
    "regular_price": "32.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 64,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 41,
        "name": "Arbuști Ornamentali",
        "slug": "arbusti-ornamentali"
      }
    ],
    "images": [
      {
        "id": 292,
        "src": "/demo-uploads/hortensia-annabelle.jpg",
        "name": "Hortensia Annabelle",
        "alt": "Hortensia Annabelle"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Alb pur"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "120 - 150 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Iunie - Septembrie"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1.2 x 1.2 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 183,
    "name": "Coriști (Corn) Cornus mas",
    "slug": "coristi-corn-cornus-mas",
    "status": "publish",
    "type": "simple",
    "description": "<p>Cornul înflorește în februarie-martie și produce fructe acrișoare, bune pentru dulceață și sirop. Este foarte longeviv.</p>",
    "short_description": "<p>Arbust rezistent, cu înflorire galbenă timpurie și fructe roșii.</p>",
    "sku": "PC-183",
    "price": "18.00",
    "regular_price": "18.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 21,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 22,
        "name": "Arbuști Fructiferi",
        "slug": "arbusti-fructiferi"
      }
    ],
    "images": [
      {
        "id": 269,
        "src": "/demo-uploads/coristi-corn-cornus-mas.jpg",
        "name": "Coriști (Corn) Cornus mas",
        "alt": "Coriști (Corn) Cornus mas"
      }
    ],
    "attributes": [
      {
        "name": "Perioadă de coacere",
        "options": [
          "August - Septembrie"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "250 - 350 cm"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "2.5 x 2 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 182,
    "name": "Caprifoi albastru Berry Blue",
    "slug": "caprifoi-albastru-berry-blue",
    "status": "publish",
    "type": "simple",
    "description": "<p>Berry Blue rezistă la geruri extreme și produce fructe dulci-acrișoare încă din mai. Este nevoie de două soiuri pentru polenizare.</p>",
    "short_description": "<p>Arbust cu fructe albastre alungite, foarte timpurii.</p>",
    "sku": "PC-182",
    "price": "19.00",
    "regular_price": "19.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 39,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 22,
        "name": "Arbuști Fructiferi",
        "slug": "arbusti-fructiferi"
      }
    ],
    "images": [
      {
        "id": 268,
        "src": "/demo-uploads/caprifoi-albastru-berry-blue.jpg",
        "name": "Caprifoi albastru Berry Blue",
        "alt": "Caprifoi albastru Berry Blue"
      }
    ],
    "attributes": [
      {
        "name": "Perioadă de coacere",
        "options": [
          "Mai - Iunie"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "120 - 150 cm"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1.5 x 1.2 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 181,
    "name": "Cătină albă Leikora",
    "slug": "catina-alba-leikora",
    "status": "publish",
    "type": "simple",
    "description": "<p>Leikora este productivă și rezistentă la secetă și ger. Are nevoie de un exemplar mascul pentru polenizare.</p>",
    "short_description": "<p>Soi femeiesc cu fructe portocalii, bogate în vitamina C.</p>",
    "sku": "PC-181",
    "price": "18.00",
    "regular_price": "18.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 68,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 22,
        "name": "Arbuști Fructiferi",
        "slug": "arbusti-fructiferi"
      }
    ],
    "images": [
      {
        "id": 267,
        "src": "/demo-uploads/catina-alba-leikora.jpg",
        "name": "Cătină albă Leikora",
        "alt": "Cătină albă Leikora"
      }
    ],
    "attributes": [
      {
        "name": "Perioadă de coacere",
        "options": [
          "Septembrie"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "200 - 300 cm"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "2 x 1.5 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 180,
    "name": "Aronia Nero",
    "slug": "aronia-nero",
    "status": "publish",
    "type": "simple",
    "description": "<p>Aronia este foarte rezistentă la ger și boli. Fructele se folosesc pentru sucuri, siropuri și dulcețuri; toamna frunzele devin roșii.</p>",
    "short_description": "<p>Arbust nepretențios cu fructe negre, bogate în antociani.</p>",
    "sku": "PC-180",
    "price": "14.00",
    "regular_price": "14.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 38,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 22,
        "name": "Arbuști Fructiferi",
        "slug": "arbusti-fructiferi"
      }
    ],
    "images": [
      {
        "id": 266,
        "src": "/demo-uploads/aronia-nero.jpg",
        "name": "Aronia Nero",
        "alt": "Aronia Nero"
      }
    ],
    "attributes": [
      {
        "name": "Perioadă de coacere",
        "options": [
          "August - Septembrie"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "150 - 200 cm"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1.5 x 1.2 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 179,
    "name": "Goji (Lycium barbarum)",
    "slug": "goji-lycium-barbarum",
    "status": "publish",
    "type": "simple",
    "description": "<p>Goji crește rapid și rezistă la ger și secetă. Fructele roșii-portocalii se pot consuma proaspete sau uscate.</p>",
    "short_description": "<p>Arbust rezistent, cu fructe roșii bogate în antioxidanți.</p>",
    "sku": "PC-179",
    "price": "15.00",
    "regular_price": "15.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 37,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 22,
        "name": "Arbuști Fructiferi",
        "slug": "arbusti-fructiferi"
      }
    ],
    "images": [
      {
        "id": 265,
        "src": "/demo-uploads/goji-lycium-barbarum.jpg",
        "name": "Goji (Lycium barbarum)",
        "alt": "Goji (Lycium barbarum)"
      }
    ],
    "attributes": [
      {
        "name": "Perioadă de coacere",
        "options": [
          "Iulie - Octombrie"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "180 - 250 cm"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1.5 x 1.5 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 178,
    "name": "Afin Chandler",
    "slug": "afin-chandler",
    "status": "publish",
    "type": "simple",
    "description": "<p>Chandler produce afine mari cât o monedă, dulci și aromate. Preferă sol acid și bogat în materie organică.</p>",
    "short_description": "<p>Soi cu fructe foarte mari, coacere eșalonată.</p>",
    "sku": "PC-178",
    "price": "26.00",
    "regular_price": "26.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 43,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 22,
        "name": "Arbuști Fructiferi",
        "slug": "arbusti-fructiferi"
      }
    ],
    "images": [
      {
        "id": 264,
        "src": "/demo-uploads/afin-chandler.jpg",
        "name": "Afin Chandler",
        "alt": "Afin Chandler"
      }
    ],
    "attributes": [
      {
        "name": "Perioadă de coacere",
        "options": [
          "Iulie - August"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "150 - 180 cm"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1.5 x 1 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 177,
    "name": "Afin Duke",
    "slug": "afin-duke",
    "status": "publish",
    "type": "simple",
    "description": "<p>Duke dă fructe mari, aromate, în cantități mari. Este potrivit pentru cultura în ghiveci sau în grădină.</p>",
    "short_description": "<p>Soi timpuriu, cu înflorire târzie ce evită înghețurile.</p>",
    "sku": "PC-177",
    "price": "24.00",
    "regular_price": "24.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 15,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 22,
        "name": "Arbuști Fructiferi",
        "slug": "arbusti-fructiferi"
      }
    ],
    "images": [
      {
        "id": 263,
        "src": "/demo-uploads/afin-duke.jpg",
        "name": "Afin Duke",
        "alt": "Afin Duke"
      }
    ],
    "attributes": [
      {
        "name": "Perioadă de coacere",
        "options": [
          "Iunie - Iulie"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "130 - 160 cm"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1.5 x 1 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 176,
    "name": "Afin Bluecrop",
    "slug": "afin-bluecrop",
    "status": "publish",
    "type": "simple",
    "description": "<p>Bluecrop produce fructe mari, albastre, ferme, cu gust excelent. Necesită sol acid (pH 4-5) și umiditate constantă.</p>",
    "short_description": "<p>Cel mai cultivat soi de afin american, foarte productiv.</p>",
    "sku": "PC-176",
    "price": "24.00",
    "regular_price": "24.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 45,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 22,
        "name": "Arbuști Fructiferi",
        "slug": "arbusti-fructiferi"
      }
    ],
    "images": [
      {
        "id": 262,
        "src": "/demo-uploads/afin-bluecrop.jpg",
        "name": "Afin Bluecrop",
        "alt": "Afin Bluecrop"
      }
    ],
    "attributes": [
      {
        "name": "Perioadă de coacere",
        "options": [
          "Iulie - August"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "150 - 180 cm"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1.5 x 1 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 175,
    "name": "Agriș Hinnonmaki verde",
    "slug": "agris-hinnonmaki-verde",
    "status": "publish",
    "type": "simple",
    "description": "<p>Hinnonmaki verde oferă fructe dulci-acrișoare, bune proaspete sau în dulceață. Este rezistent la boli.</p>",
    "short_description": "<p>Soi verde, foarte productiv, cu gust bogat.</p>",
    "sku": "PC-175",
    "price": "17.00",
    "regular_price": "17.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 54,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 22,
        "name": "Arbuști Fructiferi",
        "slug": "arbusti-fructiferi"
      }
    ],
    "images": [
      {
        "id": 261,
        "src": "/demo-uploads/agris-hinnonmaki-verde.jpg",
        "name": "Agriș Hinnonmaki verde",
        "alt": "Agriș Hinnonmaki verde"
      }
    ],
    "attributes": [
      {
        "name": "Perioadă de coacere",
        "options": [
          "Iulie"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "100 - 130 cm"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1.5 x 1 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 174,
    "name": "Agriș Hinnonmaki roșu",
    "slug": "agris-hinnonmaki-rosu",
    "status": "publish",
    "type": "simple",
    "description": "<p>Hinnonmaki roșu produce fructe aromate, cu gust de caramel. Tufa este viguroasă și foarte rezistentă la ger.</p>",
    "short_description": "<p>Soi finlandez rezistent la făinare, cu fructe roșii.</p>",
    "sku": "PC-174",
    "price": "17.00",
    "regular_price": "17.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 66,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 22,
        "name": "Arbuști Fructiferi",
        "slug": "arbusti-fructiferi"
      }
    ],
    "images": [
      {
        "id": 260,
        "src": "/demo-uploads/agris-hinnonmaki-rosu.jpg",
        "name": "Agriș Hinnonmaki roșu",
        "alt": "Agriș Hinnonmaki roșu"
      }
    ],
    "attributes": [
      {
        "name": "Perioadă de coacere",
        "options": [
          "Iulie"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "100 - 130 cm"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1.5 x 1 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 173,
    "name": "Coacăz alb Blanka",
    "slug": "coacaz-alb-blanka",
    "status": "publish",
    "type": "simple",
    "description": "<p>Blanka dă fructe galbene-albicioase, mai dulci decât cele roșii. Este decorativ și productiv.</p>",
    "short_description": "<p>Coacăz alb cu fructe dulci, translucide.</p>",
    "sku": "PC-173",
    "price": "16.00",
    "regular_price": "16.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 44,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 22,
        "name": "Arbuști Fructiferi",
        "slug": "arbusti-fructiferi"
      },
      {
        "id": 37,
        "name": "Coacăz",
        "slug": "coacaz"
      }
    ],
    "images": [
      {
        "id": 259,
        "src": "/demo-uploads/coacaz-alb-blanka.jpg",
        "name": "Coacăz alb Blanka",
        "alt": "Coacăz alb Blanka"
      }
    ],
    "attributes": [
      {
        "name": "Perioadă de coacere",
        "options": [
          "Iulie"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "120 - 150 cm"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1.5 x 1 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 172,
    "name": "Coacăz roșu Rovada",
    "slug": "coacaz-rosu-rovada",
    "status": "publish",
    "type": "simple",
    "description": "<p>Rovada este foarte productiv și ușor de cules. Fructele roșii, lucioase, se păstrează mult timp pe tufă.</p>",
    "short_description": "<p>Soi tardiv, cu ciorchini foarte lungi și fructe mari.</p>",
    "sku": "PC-172",
    "price": "16.00",
    "regular_price": "16.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 43,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 22,
        "name": "Arbuști Fructiferi",
        "slug": "arbusti-fructiferi"
      },
      {
        "id": 37,
        "name": "Coacăz",
        "slug": "coacaz"
      }
    ],
    "images": [
      {
        "id": 258,
        "src": "/demo-uploads/coacaz-rosu-rovada.jpg",
        "name": "Coacăz roșu Rovada",
        "alt": "Coacăz roșu Rovada"
      }
    ],
    "attributes": [
      {
        "name": "Perioadă de coacere",
        "options": [
          "Iulie - August"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "130 - 160 cm"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1.5 x 1 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 171,
    "name": "Coacăz roșu Jonkheer van Tets",
    "slug": "coacaz-rosu-jonkheer-van-tets",
    "status": "publish",
    "type": "simple",
    "description": "<p>Jonkheer van Tets produce fructe roșu-aprins, acidulate, perfecte pentru sucuri, jeleuri și prăjituri.</p>",
    "short_description": "<p>Soi timpuriu cu ciorchini lungi de fructe roșii.</p>",
    "sku": "PC-171",
    "price": "16.00",
    "regular_price": "16.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 23,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 22,
        "name": "Arbuști Fructiferi",
        "slug": "arbusti-fructiferi"
      },
      {
        "id": 37,
        "name": "Coacăz",
        "slug": "coacaz"
      }
    ],
    "images": [
      {
        "id": 257,
        "src": "/demo-uploads/coacaz-rosu-jonkheer-van-tets.jpg",
        "name": "Coacăz roșu Jonkheer van Tets",
        "alt": "Coacăz roșu Jonkheer van Tets"
      }
    ],
    "attributes": [
      {
        "name": "Perioadă de coacere",
        "options": [
          "Iunie - Iulie"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "120 - 150 cm"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1.5 x 1 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 170,
    "name": "Coacăz negru Ben Sarek",
    "slug": "coacaz-negru-ben-sarek",
    "status": "publish",
    "type": "simple",
    "description": "<p>Ben Sarek are tufă mică, potrivită grădinilor mici. Fructele sunt mari, dulci-acrișoare, coapte uniform.</p>",
    "short_description": "<p>Soi compact scoțian, cu fructe mari.</p>",
    "sku": "PC-170",
    "price": "16.00",
    "regular_price": "16.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 38,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 22,
        "name": "Arbuști Fructiferi",
        "slug": "arbusti-fructiferi"
      },
      {
        "id": 37,
        "name": "Coacăz",
        "slug": "coacaz"
      }
    ],
    "images": [
      {
        "id": 256,
        "src": "/demo-uploads/coacaz-negru-ben-sarek.jpg",
        "name": "Coacăz negru Ben Sarek",
        "alt": "Coacăz negru Ben Sarek"
      }
    ],
    "attributes": [
      {
        "name": "Perioadă de coacere",
        "options": [
          "Iulie"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "100 - 120 cm"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1.5 x 1 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 169,
    "name": "Coacăz negru Titania",
    "slug": "coacaz-negru-titania",
    "status": "publish",
    "type": "simple",
    "description": "<p>Titania formează tufe viguroase, cu ciorchini lungi de fructe negre, mari. Este rezistent la ger și la făinare.</p>",
    "short_description": "<p>Soi suedez productiv, bogat în vitamina C.</p>",
    "sku": "PC-169",
    "price": "16.00",
    "regular_price": "16.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 73,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 22,
        "name": "Arbuști Fructiferi",
        "slug": "arbusti-fructiferi"
      },
      {
        "id": 37,
        "name": "Coacăz",
        "slug": "coacaz"
      }
    ],
    "images": [
      {
        "id": 255,
        "src": "/demo-uploads/coacaz-negru-titania.jpg",
        "name": "Coacăz negru Titania",
        "alt": "Coacăz negru Titania"
      }
    ],
    "attributes": [
      {
        "name": "Perioadă de coacere",
        "options": [
          "Iulie"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "130 - 160 cm"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1.5 x 1 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 168,
    "name": "Mur Loch Ness",
    "slug": "mur-loch-ness",
    "status": "publish",
    "type": "simple",
    "description": "<p>Loch Ness produce recolte bogate la sfârșitul verii. Are puțini spini, iar fructele sunt dulci și ferme.</p>",
    "short_description": "<p>Soi semi-erect, cu fructe foarte mari și aromate.</p>",
    "sku": "PC-168",
    "price": "19.00",
    "regular_price": "19.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 15,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 22,
        "name": "Arbuști Fructiferi",
        "slug": "arbusti-fructiferi"
      }
    ],
    "images": [
      {
        "id": 254,
        "src": "/demo-uploads/mur-loch-ness.jpg",
        "name": "Mur Loch Ness",
        "alt": "Mur Loch Ness"
      }
    ],
    "attributes": [
      {
        "name": "Perioadă de coacere",
        "options": [
          "August - Septembrie"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "150 - 200 cm"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "2 x 1.2 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 167,
    "name": "Mur Thornfree",
    "slug": "mur-thornfree",
    "status": "publish",
    "type": "simple",
    "description": "<p>Thornfree dă fructe mari, negre și lucioase, cu gust dulce-acrișor. Este un soi viguros, ce necesită spalier.</p>",
    "short_description": "<p>Soi fără spini, foarte productiv.</p>",
    "sku": "PC-167",
    "price": "18.00",
    "regular_price": "18.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 31,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 22,
        "name": "Arbuști Fructiferi",
        "slug": "arbusti-fructiferi"
      }
    ],
    "images": [
      {
        "id": 253,
        "src": "/demo-uploads/mur-thornfree.jpg",
        "name": "Mur Thornfree",
        "alt": "Mur Thornfree"
      }
    ],
    "attributes": [
      {
        "name": "Perioadă de coacere",
        "options": [
          "August - Septembrie"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "180 - 220 cm"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "2 x 1.2 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 166,
    "name": "Mur Navaho fără spini",
    "slug": "mur-navaho-fara-spini",
    "status": "publish",
    "type": "simple",
    "description": "<p>Navaho nu necesită spalier, are lăstari rigizi și produce fructe mari, ferme și foarte dulci. Rezistă bine la ger.</p>",
    "short_description": "<p>Mur erect, fără spini, cu fructe negre și dulci.</p>",
    "sku": "PC-166",
    "price": "18.00",
    "regular_price": "18.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 15,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 22,
        "name": "Arbuști Fructiferi",
        "slug": "arbusti-fructiferi"
      }
    ],
    "images": [
      {
        "id": 252,
        "src": "/demo-uploads/mur-navaho-fara-spini.jpg",
        "name": "Mur Navaho fără spini",
        "alt": "Mur Navaho fără spini"
      }
    ],
    "attributes": [
      {
        "name": "Perioadă de coacere",
        "options": [
          "Iulie - August"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "150 - 180 cm"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "2 x 1 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 165,
    "name": "Zmeur galben Fallgold",
    "slug": "zmeur-galben-fallgold",
    "status": "publish",
    "type": "simple",
    "description": "<p>Fallgold are fructe galben-aurii, delicate și aromate. Rodește pe lăstari anuali și este ușor de întreținut.</p>",
    "short_description": "<p>Soi remontant cu fructe galbene, foarte dulci.</p>",
    "sku": "PC-165",
    "price": "16.00",
    "regular_price": "16.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 52,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 22,
        "name": "Arbuști Fructiferi",
        "slug": "arbusti-fructiferi"
      },
      {
        "id": 35,
        "name": "Zmeur",
        "slug": "zmeur"
      }
    ],
    "images": [
      {
        "id": 251,
        "src": "/demo-uploads/zmeur-galben-fallgold.jpg",
        "name": "Zmeur galben Fallgold",
        "alt": "Zmeur galben Fallgold"
      }
    ],
    "attributes": [
      {
        "name": "Perioadă de coacere",
        "options": [
          "Iulie - Octombrie"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "140 - 170 cm"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1.5 x 0.5 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 164,
    "name": "Zmeur Willamette",
    "slug": "zmeur-willamette",
    "status": "publish",
    "type": "simple",
    "description": "<p>Willamette rodește abundent la începutul verii. Fructele sunt aromate, bune pentru consum proaspăt și congelare.</p>",
    "short_description": "<p>Soi timpuriu cu fructe mari, roșii-închis.</p>",
    "sku": "PC-164",
    "price": "14.00",
    "regular_price": "14.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 50,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 22,
        "name": "Arbuști Fructiferi",
        "slug": "arbusti-fructiferi"
      },
      {
        "id": 35,
        "name": "Zmeur",
        "slug": "zmeur"
      }
    ],
    "images": [
      {
        "id": 250,
        "src": "/demo-uploads/zmeur-willamette.jpg",
        "name": "Zmeur Willamette",
        "alt": "Zmeur Willamette"
      }
    ],
    "attributes": [
      {
        "name": "Perioadă de coacere",
        "options": [
          "Iunie - Iulie"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "150 - 180 cm"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1.5 x 0.5 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 163,
    "name": "Zmeur Polka",
    "slug": "zmeur-polka",
    "status": "publish",
    "type": "simple",
    "description": "<p>Polka produce fructe mari, roșii, ferme, cu gust dulce-acrișor. Se coace de la sfârșitul verii până la îngheț.</p>",
    "short_description": "<p>Soi remontant polonez, cu fructe mari și aromate.</p>",
    "sku": "PC-163",
    "price": "15.00",
    "regular_price": "15.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 22,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 22,
        "name": "Arbuști Fructiferi",
        "slug": "arbusti-fructiferi"
      },
      {
        "id": 35,
        "name": "Zmeur",
        "slug": "zmeur"
      }
    ],
    "images": [
      {
        "id": 249,
        "src": "/demo-uploads/zmeur-polka.jpg",
        "name": "Zmeur Polka",
        "alt": "Zmeur Polka"
      }
    ],
    "attributes": [
      {
        "name": "Perioadă de coacere",
        "options": [
          "Iulie - Octombrie"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "130 - 160 cm"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1.5 x 0.5 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 162,
    "name": "Zmeur Heritage",
    "slug": "zmeur-heritage",
    "status": "publish",
    "type": "simple",
    "description": "<p>Heritage rodește vara și toamna, pe lăstari de un an și doi. Plantele sunt viguroase, rezistente și foarte productive.</p>",
    "short_description": "<p>Soi remontant cu fructe roșii, dulci și fermitate bună.</p>",
    "sku": "PC-162",
    "price": "14.00",
    "regular_price": "14.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 79,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 22,
        "name": "Arbuști Fructiferi",
        "slug": "arbusti-fructiferi"
      },
      {
        "id": 35,
        "name": "Zmeur",
        "slug": "zmeur"
      }
    ],
    "images": [
      {
        "id": 248,
        "src": "/demo-uploads/zmeur-heritage.jpg",
        "name": "Zmeur Heritage",
        "alt": "Zmeur Heritage"
      }
    ],
    "attributes": [
      {
        "name": "Perioadă de coacere",
        "options": [
          "Iulie - Octombrie"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "150 - 180 cm"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1.5 x 0.5 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 161,
    "name": "Piersic Cardinal",
    "slug": "piersic-cardinal",
    "status": "publish",
    "type": "simple",
    "description": "<p>Cardinal oferă piersici suculente, cu pulpă galbenă și gust echilibrat. Se coace la jumătatea verii.</p>",
    "short_description": "<p>Soi timpuriu cu fructe mari, roșii, foarte gustoase.</p>",
    "sku": "PC-161",
    "price": "28.00",
    "regular_price": "28.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 46,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 30,
        "name": "Piersici",
        "slug": "piersici"
      },
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      }
    ],
    "images": [
      {
        "id": 247,
        "src": "/demo-uploads/piersic-cardinal.jpg",
        "name": "Piersic Cardinal",
        "alt": "Piersic Cardinal"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "Piersic franc"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "Iulie"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Autofertil"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "4 x 3 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 160,
    "name": "Cais Harcot",
    "slug": "cais-harcot",
    "status": "publish",
    "type": "simple",
    "description": "<p>Harcot formează caise mijlocii-mari, portocalii cu obraz roșu, dulci și suculente. Înflorește mai târziu, evitând înghețurile.</p>",
    "short_description": "<p>Soi canadian rezistent la ger și boli, productiv.</p>",
    "sku": "PC-160",
    "price": "32.00",
    "regular_price": "32.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 22,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 29,
        "name": "Caiși",
        "slug": "caisi"
      },
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      }
    ],
    "images": [
      {
        "id": 246,
        "src": "/demo-uploads/cais-harcot.jpg",
        "name": "Cais Harcot",
        "alt": "Cais Harcot"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "Zarzăr"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "Iulie"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Autofertil"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "4 x 4 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 159,
    "name": "Cais Tomcot",
    "slug": "cais-tomcot",
    "status": "publish",
    "type": "simple",
    "description": "<p>Tomcot produce caise mari, ferme și dulci, ce se coc la începutul verii. Preferă solurile calde, drenate și însorite.</p>",
    "short_description": "<p>Soi timpuriu cu fructe mari, portocalii, foarte aromate.</p>",
    "sku": "PC-159",
    "price": "32.00",
    "regular_price": "32.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 18,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 29,
        "name": "Caiși",
        "slug": "caisi"
      },
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      }
    ],
    "images": [
      {
        "id": 245,
        "src": "/demo-uploads/cais-tomcot.jpg",
        "name": "Cais Tomcot",
        "alt": "Cais Tomcot"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "Zarzăr"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "Iunie - Iulie"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Harcot, Dacia"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "4 x 4 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 158,
    "name": "Cireș Kordia",
    "slug": "cires-kordia",
    "status": "publish",
    "type": "simple",
    "description": "<p>Kordia dă cireșe mari, roșu-închis, dulci, cu crăpare redusă. Necesită polenizator compatibil.</p>",
    "short_description": "<p>Soi tardiv cu fructe foarte mari și ferme.</p>",
    "sku": "PC-158",
    "price": "32.00",
    "regular_price": "32.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 36,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 28,
        "name": "Cireși",
        "slug": "ciresi"
      },
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      }
    ],
    "images": [
      {
        "id": 244,
        "src": "/demo-uploads/cires-kordia.jpg",
        "name": "Cireș Kordia",
        "alt": "Cireș Kordia"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "Mahaleb"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "Iunie - Iulie"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Van, Regina"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "5 x 4 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 157,
    "name": "Cireș Van",
    "slug": "cires-van",
    "status": "publish",
    "type": "simple",
    "description": "<p>Van produce cireșe mari, dulci și crocante, cu rodire constantă. Este un soi de mijloc de sezon, apreciat în grădinile familiale.</p>",
    "short_description": "<p>Soi vechi, rezistent la ger, cu fructe roșu-închis.</p>",
    "sku": "PC-157",
    "price": "30.00",
    "regular_price": "30.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 61,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 28,
        "name": "Cireși",
        "slug": "ciresi"
      },
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      }
    ],
    "images": [
      {
        "id": 243,
        "src": "/demo-uploads/cires-van.jpg",
        "name": "Cireș Van",
        "alt": "Cireș Van"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "Mahaleb"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "Iunie"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Stella, Kordia"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "5 x 4 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 156,
    "name": "Cireș Germersdorf",
    "slug": "cires-germersdorf",
    "status": "publish",
    "type": "simple",
    "description": "<p>Germersdorf formează fructe mari, ferme, dulci și suculente. Se coace târziu și rezistă bine la crăpare.</p>",
    "short_description": "<p>Soi de cireșe mari, crocante, de culoare închisă.</p>",
    "sku": "PC-156",
    "price": "30.00",
    "regular_price": "30.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 78,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 28,
        "name": "Cireși",
        "slug": "ciresi"
      },
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      }
    ],
    "images": [
      {
        "id": 242,
        "src": "/demo-uploads/cires-germersdorf.jpg",
        "name": "Cireș Germersdorf",
        "alt": "Cireș Germersdorf"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "Mahaleb"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "Iunie - Iulie"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Van, Stella"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "5 x 4 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 155,
    "name": "Prun Tuleu Gras",
    "slug": "prun-tuleu-gras",
    "status": "publish",
    "type": "simple",
    "description": "<p>Tuleu gras produce prune mari, violet-albăstrui, suculente. Este foarte adaptat climei din România.</p>",
    "short_description": "<p>Soi românesc timpuriu, cu fructe mari și rezistență la ger.</p>",
    "sku": "PC-155",
    "price": "24.00",
    "regular_price": "24.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 59,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      },
      {
        "id": 27,
        "name": "Pruni",
        "slug": "pruni"
      }
    ],
    "images": [
      {
        "id": 241,
        "src": "/demo-uploads/prun-tuleu-gras.jpg",
        "name": "Prun Tuleu Gras",
        "alt": "Prun Tuleu Gras"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "Mirobolan"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "August"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Stanley, Anna Späth"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "4 x 4 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 154,
    "name": "Prun Anna Späth",
    "slug": "prun-anna-spath",
    "status": "publish",
    "type": "simple",
    "description": "<p>Anna Späth are fructe mari, suculente, cu pulpă galben-verzuie. Este foarte bun pentru consum proaspăt și prăjituri.</p>",
    "short_description": "<p>Soi tardiv de prune violet-închis, foarte dulci.</p>",
    "sku": "PC-154",
    "price": "24.00",
    "regular_price": "24.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 16,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      },
      {
        "id": 27,
        "name": "Pruni",
        "slug": "pruni"
      }
    ],
    "images": [
      {
        "id": 240,
        "src": "/demo-uploads/prun-anna-spath.jpg",
        "name": "Prun Anna Späth",
        "alt": "Prun Anna Späth"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "Mirobolan"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "Septembrie"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Autofertil"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "4 x 4 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 153,
    "name": "Păr Santa Maria",
    "slug": "par-santa-maria",
    "status": "publish",
    "type": "simple",
    "description": "<p>Santa Maria produce pere mari, galben-verzui, cu pulpă suculentă și parfumată. Este un soi vigoros, cu rodire abundentă.</p>",
    "short_description": "<p>Soi timpuriu de vară, cu fructe mari și foarte gustoase.</p>",
    "sku": "PC-153",
    "price": "29.00",
    "regular_price": "29.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 69,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 26,
        "name": "Peri",
        "slug": "peri"
      },
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      }
    ],
    "images": [
      {
        "id": 239,
        "src": "/demo-uploads/par-santa-maria.jpg",
        "name": "Păr Santa Maria",
        "alt": "Păr Santa Maria"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "Gutui A"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "August"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Williams, Abate Fetel"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "4 x 3 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 152,
    "name": "Păr Abate Fetel",
    "slug": "par-abate-fetel",
    "status": "publish",
    "type": "simple",
    "description": "<p>Abate Fetel are pere alungite, galben-aurii, cu pulpă fină și dulce. Preferă soluri bine drenate și poziții însorite.</p>",
    "short_description": "<p>Soi italian cu fructe foarte mari și aromate.</p>",
    "sku": "PC-152",
    "price": "30.00",
    "regular_price": "30.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 73,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 26,
        "name": "Peri",
        "slug": "peri"
      },
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      }
    ],
    "images": [
      {
        "id": 238,
        "src": "/demo-uploads/par-abate-fetel.jpg",
        "name": "Păr Abate Fetel",
        "alt": "Păr Abate Fetel"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "Gutui A"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "Septembrie"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Williams, Conference"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "4 x 3 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 151,
    "name": "Păr Conference",
    "slug": "par-conference",
    "status": "publish",
    "type": "simple",
    "description": "<p>Conference formează fructe lungi, cu coajă verde-ruginie și pulpă dulce, untoasă. Rodește constant și se păstrează bine.</p>",
    "short_description": "<p>Soi productiv și rezistent, cu fructe alungite.</p>",
    "sku": "PC-151",
    "price": "28.00",
    "regular_price": "28.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 79,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 26,
        "name": "Peri",
        "slug": "peri"
      },
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      }
    ],
    "images": [
      {
        "id": 237,
        "src": "/demo-uploads/par-conference.jpg",
        "name": "Păr Conference",
        "alt": "Păr Conference"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "Gutui A"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "Septembrie"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Williams, Parțial autofertil"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "4 x 3 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 150,
    "name": "Păr Williams",
    "slug": "par-williams",
    "status": "publish",
    "type": "simple",
    "description": "<p>Williams produce pere mijlocii-mari cu pulpă fină, topită și parfumată. Este ideal pentru consum proaspăt, compot și dulceață.</p>",
    "short_description": "<p>Soi de vară, cu fructe galbene, aromate și foarte suculente.</p>",
    "sku": "PC-150",
    "price": "28.00",
    "regular_price": "28.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 78,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 26,
        "name": "Peri",
        "slug": "peri"
      },
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      }
    ],
    "images": [
      {
        "id": 236,
        "src": "/demo-uploads/par-williams.jpg",
        "name": "Păr Williams",
        "alt": "Păr Williams"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "Gutui A"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "August - Septembrie"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Conference, Santa Maria"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "4 x 3 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 149,
    "name": "Măr Pinova",
    "slug": "mar-pinova",
    "status": "publish",
    "type": "simple",
    "description": "<p>Pinova are fructe galben-portocalii cu obraz roșu, crocante și aromate. Este tolerant la boli și se păstrează bine.</p>",
    "short_description": "<p>Soi aromat, dulce-acrișor, cu producție mare.</p>",
    "sku": "PC-149",
    "price": "27.00",
    "regular_price": "27.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 41,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 25,
        "name": "Meri",
        "slug": "meri"
      },
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      }
    ],
    "images": [
      {
        "id": 235,
        "src": "/demo-uploads/mar-pinova.jpg",
        "name": "Măr Pinova",
        "alt": "Măr Pinova"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "MM106"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "Septembrie - Octombrie"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Golden Delicious, Gala"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "4 x 3 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 148,
    "name": "Măr Granny Smith",
    "slug": "mar-granny-smith",
    "status": "publish",
    "type": "simple",
    "description": "<p>Granny Smith dă fructe verzi, ferme, cu gust acidulat, bune și pentru desert. Se păstrează luni întregi în condiții bune.</p>",
    "short_description": "<p>Soi verde, acrișor și foarte crocant.</p>",
    "sku": "PC-148",
    "price": "27.00",
    "regular_price": "27.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 24,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 25,
        "name": "Meri",
        "slug": "meri"
      },
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      }
    ],
    "images": [
      {
        "id": 234,
        "src": "/demo-uploads/mar-granny-smith.jpg",
        "name": "Măr Granny Smith",
        "alt": "Măr Granny Smith"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "MM106"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "Octombrie"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Golden Delicious, Jonathan"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "4 x 3 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 147,
    "name": "Măr Fuji",
    "slug": "mar-fuji",
    "status": "publish",
    "type": "simple",
    "description": "<p>Fuji produce fructe mari, suculente și crocante, cu un conținut ridicat de zahăr. Are nevoie de poziții însorite și veri lungi.</p>",
    "short_description": "<p>Soi tardiv, foarte dulce, cu păstrare excelentă.</p>",
    "sku": "PC-147",
    "price": "28.00",
    "regular_price": "28.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 72,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 25,
        "name": "Meri",
        "slug": "meri"
      },
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      }
    ],
    "images": [
      {
        "id": 233,
        "src": "/demo-uploads/mar-fuji.jpg",
        "name": "Măr Fuji",
        "alt": "Măr Fuji"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "MM106"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "Octombrie"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Golden Delicious, Gala"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "4 x 3 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 146,
    "name": "Măr Gala",
    "slug": "mar-gala",
    "status": "publish",
    "type": "simple",
    "description": "<p>Gala are fructe mijlocii, galbene cu dungi roșii, aromate și foarte gustoase. Intră rapid pe rod și este preferat de copii.</p>",
    "short_description": "<p>Soi timpuriu de toamnă, dulce și crocant.</p>",
    "sku": "PC-146",
    "price": "27.00",
    "regular_price": "27.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 66,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 25,
        "name": "Meri",
        "slug": "meri"
      },
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      }
    ],
    "images": [
      {
        "id": 232,
        "src": "/demo-uploads/mar-gala.jpg",
        "name": "Măr Gala",
        "alt": "Măr Gala"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "MM106"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "Septembrie"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Golden Delicious, Fuji"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "4 x 3 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 145,
    "name": "Măr Starkrimson",
    "slug": "mar-starkrimson",
    "status": "publish",
    "type": "simple",
    "description": "<p>Starkrimson formează pomi compacți, cu fructe roșii-închis, dulci și crocante. Este potrivit pentru consum proaspăt și păstrare.</p>",
    "short_description": "<p>Mutație roșie intens de Red Delicious, cu fructe atractive.</p>",
    "sku": "PC-145",
    "price": "25.00",
    "regular_price": "25.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 25,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 25,
        "name": "Meri",
        "slug": "meri"
      },
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      }
    ],
    "images": [
      {
        "id": 231,
        "src": "/demo-uploads/mar-starkrimson.jpg",
        "name": "Măr Starkrimson",
        "alt": "Măr Starkrimson"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "MM106"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "Septembrie - Octombrie"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Golden Delicious, Jonathan"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "4 x 3 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 144,
    "name": "Măr Generos",
    "slug": "mar-generos",
    "status": "publish",
    "type": "simple",
    "description": "<p>Generos oferă fructe mari, cu epiderma galben-verzuie colorată în roșu. Este un soi de toamnă-iarnă, apreciat pentru gust și productivitate.</p>",
    "short_description": "<p>Soi românesc productiv, cu fructe mari și rezistență bună la boli.</p>",
    "sku": "PC-144",
    "price": "26.00",
    "regular_price": "26.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 15,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 25,
        "name": "Meri",
        "slug": "meri"
      },
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      }
    ],
    "images": [
      {
        "id": 230,
        "src": "/demo-uploads/mar-generos.jpg",
        "name": "Măr Generos",
        "alt": "Măr Generos"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "MM106"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "Septembrie - Octombrie"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Florina, Idared"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "4 x 3 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 143,
    "name": "Măr Jonathan",
    "slug": "mar-jonathan",
    "status": "publish",
    "type": "simple",
    "description": "<p>Jonathan are fructe mici-mijlocii, cu pulpă albă, fină și aromată. Este rezistent la ger și se adaptează bine în zone deluroase.</p>",
    "short_description": "<p>Soi de toamnă cu fructe roșii, dulce-acrișoare.</p>",
    "sku": "PC-143",
    "price": "24.00",
    "regular_price": "24.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 80,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 25,
        "name": "Meri",
        "slug": "meri"
      },
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      }
    ],
    "images": [
      {
        "id": 229,
        "src": "/demo-uploads/mar-jonathan.jpg",
        "name": "Măr Jonathan",
        "alt": "Măr Jonathan"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "MM106"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "Septembrie - Octombrie"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Golden Delicious, Idared"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "4 x 3 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 142,
    "name": "Măr Golden Delicious",
    "slug": "mar-golden-delicious",
    "status": "publish",
    "type": "simple",
    "description": "<p>Golden Delicious produce fructe mijlocii-mari, cu pulpă fermă și suculentă. Se păstrează bine și rodește constant an de an.</p>",
    "short_description": "<p>Soi galben-auriu, dulce și aromat, foarte productiv.</p>",
    "sku": "PC-142",
    "price": "24.00",
    "regular_price": "24.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 71,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 25,
        "name": "Meri",
        "slug": "meri"
      },
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      }
    ],
    "images": [
      {
        "id": 228,
        "src": "/demo-uploads/mar-golden-delicious.jpg",
        "name": "Măr Golden Delicious",
        "alt": "Măr Golden Delicious"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "MM106"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "Septembrie - Octombrie"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Jonathan, Idared, Gala"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "4 x 3 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 112,
    "name": "Nuc Altoit Milotai 10",
    "slug": "nuc-altoit-milotai-10",
    "status": "publish",
    "type": "simple",
    "description": "<p>Nucii altoiți Milotai 10 produc nuci mari, cu coajă subțire ușor de spart manual. Miezul este galben-auriu, cu gust fin și conținut ridicat de uleiuri nobile.</p>",
    "short_description": "<p>Soi nobil de nuc altoit cu intrare rapidă pe rod (anul 3-4), randament miez peste 52%.</p>",
    "sku": "POM-NUC-111",
    "price": "85.00",
    "regular_price": "85.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 13,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 31,
        "name": "Nuci Altoiți",
        "slug": "nuci"
      },
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      }
    ],
    "images": [
      {
        "id": 129,
        "src": "/demo-uploads/agris-1.jpg",
        "name": "agris",
        "alt": "Nuc Altoit Milotai 10"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "Juglans regia"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "Sfârșit de septembrie - Octombrie"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Tiszacsécsi 83",
          "Alsószentiváni 117"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "8 x 8 metri"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 111,
    "name": "Piersic Redhaven",
    "slug": "piersic-redhaven",
    "status": "publish",
    "type": "simple",
    "description": "<p>Piersicul Redhaven este un soi extrem de productiv și fiabil. Pulpa este galbenă, striată cu roșu în jurul sâmburelui, aromată, zemoasă și neaderentă la sâmbure</p>",
    "short_description": "<p>Cel mai cultivat soi de piersic din lume: fructe mari, catifelate, pulpă galbenă suculentă.</p>",
    "sku": "POM-PIE-110",
    "price": "24.00",
    "regular_price": "24.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 55,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 30,
        "name": "Piersici",
        "slug": "piersici"
      },
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      }
    ],
    "images": [
      {
        "id": 130,
        "src": "/demo-uploads/forsythia-1.jpg",
        "name": "forsythia",
        "alt": "Piersic Redhaven"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "Piersic franc"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "Sfârșit de iulie - început de august"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Autofertil"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "4 x 3 metri"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 110,
    "name": "Cais Dacia",
    "slug": "cais-dacia",
    "status": "publish",
    "type": "simple",
    "description": "<p>Cais Dacia este adaptat perfect condițiilor climatice din România, având o înflorire mai târzie care protejează recolta de brumele târzii de primăvară.</p>",
    "short_description": "<p>Soi autohton cu fructe foarte mari, pulpă portocalie intensă, fin aromată și sâmbure dulce.</p>",
    "sku": "POM-CAI-109",
    "price": "26.00",
    "regular_price": "26.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 49,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 29,
        "name": "Caiși",
        "slug": "caisi"
      },
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      }
    ],
    "images": [
      {
        "id": 131,
        "src": "/demo-uploads/spirea.jpg",
        "name": "spirea",
        "alt": "Cais Dacia"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "Zarzăr"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "Iulie"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Autofertil"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "4 x 4 metri"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 109,
    "name": "Măr Idared",
    "slug": "mar-idared",
    "status": "publish",
    "type": "simple",
    "description": "<p>Soi american foarte productiv, excelent pentru păstrare îndelungată în cămară sau depozite frigorifice până în primăvară.</p>",
    "short_description": "<p>Soi productiv de iarnă cu fructe mari, roșii-strălucitoare, cu durată lungă de depozitare.</p>",
    "sku": "POM-MER-107",
    "price": "22.00",
    "regular_price": "22.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 95,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 25,
        "name": "Meri",
        "slug": "meri"
      },
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      }
    ],
    "images": [
      {
        "id": 132,
        "src": "/demo-uploads/zmeur-1.jpg",
        "name": "zmeur",
        "alt": "Măr Idared"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "MM106"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "Sfârșit de septembrie - Octombrie"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Golden Delicious",
          "Florina",
          "Jonathan"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "4 x 3 metri"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 106,
    "name": "Zmeur Remontant Polka",
    "slug": "zmeur-remontant-polka",
    "status": "publish",
    "type": "simple",
    "description": "<p>Rodește pe lăstarii din anul curent. Fructele sunt mari, ferme, roșu-strălucitor, ideale pentru consum proaspăt și congelare.</p>",
    "short_description": "<p>Soi remontant foarte productiv cu fructe mari, recoltare din iulie până la ger.</p>",
    "sku": "ARB-ZME-106",
    "price": "6.00",
    "regular_price": "6.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 296,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 22,
        "name": "Arbuști Fructiferi",
        "slug": "arbusti-fructiferi"
      },
      {
        "id": 35,
        "name": "Zmeur",
        "slug": "zmeur"
      }
    ],
    "images": [
      {
        "id": 124,
        "src": "/demo-uploads/zmeur.jpg",
        "name": "zmeur",
        "alt": "Zmeur Remontant Polka"
      }
    ],
    "attributes": [
      {
        "name": "Perioadă de coacere",
        "options": [
          "Iulie - Octombrie"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "130 - 160 cm"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "1.5 x 0.5 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 104,
    "name": "Cireș Boambe de Cotnari",
    "slug": "cires-boambe-de-cotnari",
    "status": "publish",
    "type": "simple",
    "description": "<p>Cireș de vigoare mare, foarte rezistent la ger și secetă, cu fructe inconfundabile, suculente și neaderente la sâmbure.</p>",
    "short_description": "<p>Soi românesc tradițional cu cireșe mari, pietroase, bicolore (galben cu roșu) și pulpă crocantă.</p>",
    "sku": "POM-CIR-104",
    "price": "28.00",
    "regular_price": "28.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 44,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 28,
        "name": "Cireși",
        "slug": "ciresi"
      },
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      }
    ],
    "images": [
      {
        "id": 134,
        "src": "/demo-uploads/flamingo.jpg",
        "name": "flamingo",
        "alt": "Cireș Boambe de Cotnari"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "Mahaleb"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "Sfârșit de iunie - început de iulie"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Stella",
          "Van",
          "Germersdorf"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "5 x 4 metri"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 103,
    "name": "Prun Stanley",
    "slug": "prun-stanley",
    "status": "publish",
    "type": "simple",
    "description": "<p><strong>Prun Stanley</strong> este cel mai sigur soi de prun pentru recolte bogate an de an. Fructele mari, albastru-închis cu pruină groasă, sunt ideale pentru gem, magiun, uscare și consum proaspăt.</p>",
    "short_description": "<p>Soi autofertil foarte rezistent, fructe mari ovoidale, neaderente la sâmbure.</p>",
    "sku": "POM-PRU-103",
    "price": "22.00",
    "regular_price": "22.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 140,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      },
      {
        "id": 27,
        "name": "Pruni",
        "slug": "pruni"
      }
    ],
    "images": [
      {
        "id": 125,
        "src": "/demo-uploads/forsythia.jpg",
        "name": "forsythia",
        "alt": "Prun Stanley"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "Mirobolan (corcoduș)"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "Sfârșit de august - Septembrie"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Autofertil (nu necesită alți pomi)"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "4 x 4 metri"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 102,
    "name": "Păr Williams Galben",
    "slug": "par-williams-galben",
    "status": "publish",
    "type": "simple",
    "description": "<p>Păr Williams Galben este soiul de păr cel mai cultivat pe plan mondial, apreciat atât pentru consum în stare proaspătă cât și pentru distilare (faimoasa țuică/rachiu de pere Williams).</p>",
    "short_description": "<p>Etalonul perelor de toamnă: pulpă fondantă, extrem de aromată, zemoasă, parfum nobil.</p>",
    "sku": "POM-PAR-102",
    "price": "25.00",
    "regular_price": "25.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 60,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 26,
        "name": "Peri",
        "slug": "peri"
      },
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      }
    ],
    "images": [
      {
        "id": 135,
        "src": "/demo-uploads/coacaz_negru.jpg",
        "name": "coacaz_negru",
        "alt": "Păr Williams Galben"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "Gutui A cu intermediar (vigoare medie)"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "Sfârșit de august - Septembrie"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Favorita lui Clapp",
          "Conference"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "4 x 3 metri"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 101,
    "name": "Măr Florina",
    "slug": "mar-florina",
    "status": "publish",
    "type": "simple",
    "description": "<p>Măr Florina este unul dintre cele mai apreciate soiuri de măr rezistente la rapăn și făinare, ideal pentru livezi bio și grădini familiale. Fructele au pulpa galben-crem, crocantă, zemoasă, cu aromă fină și gust dulce plăcut.</p>\n<p>Recomandare plantare: Toamna sau primăvara devreme, în sol fertil și bine drenat, cu expunere solară completă.</p>",
    "short_description": "<p>Soi de iarnă cu rezistență genetică la rapăn. Fructe mijlocii spre mari, roșii-dungate, dulci și crocante.</p>",
    "sku": "POM-MER-101",
    "price": "22.00",
    "regular_price": "22.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 120,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 25,
        "name": "Meri",
        "slug": "meri"
      },
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      }
    ],
    "images": [
      {
        "id": 136,
        "src": "/demo-uploads/chaenomeles.jpg",
        "name": "chaenomeles",
        "alt": "Măr Florina"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "MM106 (vigoare mijlocie)"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "Octombrie (păstrare până în martie)"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Golden Delicious",
          "Jonathan",
          "Idared"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "4 x 3 metri"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 15,
    "name": "Măr Clar Alb",
    "slug": "mar-clar-alb",
    "status": "publish",
    "type": "simple",
    "description": "<p><strong>Măr Clar Alb</strong> (cunoscut popular ca Mărul de Vară) este renumit pentru coacerea foarte timpurie. Pomul este de vigoare mijlocie și intră rapid pe rod.</p>",
    "short_description": "<p>Cel mai timpuriu soi de măr de vară din România. Fructe albicioase, răcoritoare, dulci-acrișoare.</p>",
    "sku": "POM-MER-015",
    "price": "22.00",
    "regular_price": "22.00",
    "sale_price": "",
    "stock_status": "instock",
    "stock_quantity": 85,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 25,
        "name": "Meri",
        "slug": "meri"
      },
      {
        "id": 24,
        "name": "Pomi Fructiferi",
        "slug": "pomi-fructiferi"
      }
    ],
    "images": [
      {
        "id": 16,
        "src": "/demo-uploads/marClarAlb.jpg",
        "name": "marClarAlb",
        "alt": "Măr Clar Alb"
      }
    ],
    "attributes": [
      {
        "name": "Portaltoi",
        "options": [
          "M9 (vigoare redusă, rodire rapidă)"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de coacere",
        "options": [
          "Iulie (vară timpurie)"
        ],
        "visible": true
      },
      {
        "name": "Polenizatori",
        "options": [
          "Autofertil / Parțial autofertil"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "3 x 2 metri"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  },
  {
    "id": 227,
    "name": "Photinia Red Robin",
    "slug": "photinia-red-robin",
    "status": "publish",
    "type": "simple",
    "description": "<p>Photinia Red Robin este ideală pentru garduri vii și grupuri decorative. Preferă adăpost de vânturi reci.</p>",
    "short_description": "<p>Frunziș nou roșu-aprins, veșnic verde.</p>",
    "sku": "PC-227",
    "price": "24.00",
    "regular_price": "24.00",
    "sale_price": "",
    "stock_status": "outofstock",
    "stock_quantity": 0,
    "manage_stock": true,
    "low_stock_amount": 5,
    "categories": [
      {
        "id": 41,
        "name": "Arbuști Ornamentali",
        "slug": "arbusti-ornamentali"
      }
    ],
    "images": [
      {
        "id": 313,
        "src": "/demo-uploads/photinia-red-robin.jpg",
        "name": "Photinia Red Robin",
        "alt": "Photinia Red Robin"
      }
    ],
    "attributes": [
      {
        "name": "Culoare",
        "options": [
          "Frunziș roșu-aprins"
        ],
        "visible": true
      },
      {
        "name": "Înălțime la maturitate",
        "options": [
          "200 - 300 cm"
        ],
        "visible": true
      },
      {
        "name": "Perioadă de înflorire",
        "options": [
          "Aprilie - Mai"
        ],
        "visible": true
      },
      {
        "name": "Distanță de plantare",
        "options": [
          "0.8 x 0.8 m"
        ],
        "visible": true
      }
    ],
    "featured": false,
    "date_created": "2026-10-15T09:00:00"
  }
]

export const DEMO_ADMIN_ORDERS: Order[] = [
  {
    id: 1048,
    status: "pending",
    currency: "RON",
    total: "186.00",
    date_created: "2026-11-29T10:15:00",
    payment_method_title: "Plată Ramburs la Curier (Numerar sau Card)",
    customer_note: "Rog apel telefonic cu o zi înainte de livrare.",
    billing: {
      first_name: "Mihai",
      last_name: "Dumitrescu",
      email: "mihai.dumitrescu@exemplu.ro",
      phone: "0744123890",
      address_1: "Strada Primăverii Nr. 24",
      city: "Cluj-Napoca",
      state: "CJ",
      postcode: "400001",
      country: "RO"
    },
    shipping: {
      first_name: "Mihai",
      last_name: "Dumitrescu",
      email: "mihai.dumitrescu@exemplu.ro",
      phone: "0744123890",
      address_1: "Strada Primăverii Nr. 24",
      city: "Cluj-Napoca",
      state: "CJ",
      postcode: "400001",
      country: "RO"
    },
    line_items: [
      { id: 1, name: "Trandafir Eiffel Tower", product_id: 205, quantity: 3, price: 26, subtotal: "78.00", total: "78.00" },
      { id: 2, name: "Trandafir Mister Lincoln", product_id: 201, quantity: 3, price: 26, subtotal: "78.00", total: "78.00" }
    ]
  },
  {
    id: 1047,
    status: "pending",
    currency: "RON",
    total: "235.00",
    date_created: "2026-11-28T16:40:00",
    payment_method_title: "Plată Ramburs la Curier (Numerar sau Card)",
    customer_note: "Prefer livrare în prima parte a zilei.",
    billing: {
      first_name: "Elena",
      last_name: "Munteanu",
      email: "elena.munteanu@exemplu.ro",
      phone: "0722987654",
      address_1: "Str. Avram Iancu Nr. 112",
      city: "Sibiu",
      state: "SB",
      postcode: "550183",
      country: "RO"
    },
    shipping: {
      first_name: "Elena",
      last_name: "Munteanu",
      email: "elena.munteanu@exemplu.ro",
      phone: "0722987654",
      address_1: "Str. Avram Iancu Nr. 112",
      city: "Sibiu",
      state: "SB",
      postcode: "550183",
      country: "RO"
    },
    line_items: [
      { id: 3, name: "Măr Florina", product_id: 101, quantity: 4, price: 32, subtotal: "128.00", total: "128.00" },
      { id: 4, name: "Păr Conference", product_id: 108, quantity: 2, price: 38.5, subtotal: "77.00", total: "77.00" }
    ]
  },
  {
    id: 1046,
    status: "processing",
    currency: "RON",
    total: "160.00",
    date_created: "2026-11-27T11:20:00",
    payment_method_title: "Plată Ramburs la Curier (Numerar sau Card)",
    customer_note: "",
    billing: {
      first_name: "Andrei",
      last_name: "Popa",
      email: "andrei.popa@exemplu.ro",
      phone: "0755332211",
      address_1: "Bulevardul Unirii Nr. 45, Bl. M2, Ap. 14",
      city: "Alba Iulia",
      state: "AB",
      postcode: "510118",
      country: "RO"
    },
    shipping: {
      first_name: "Andrei",
      last_name: "Popa",
      email: "andrei.popa@exemplu.ro",
      phone: "0755332211",
      address_1: "Bulevardul Unirii Nr. 45, Bl. M2, Ap. 14",
      city: "Alba Iulia",
      state: "AB",
      postcode: "510118",
      country: "RO"
    },
    line_items: [
      { id: 5, name: "Afin Bluecrop", product_id: 145, quantity: 5, price: 26, subtotal: "130.00", total: "130.00" }
    ]
  },
  {
    id: 1045,
    status: "prepared",
    currency: "RON",
    total: "310.00",
    date_created: "2026-11-26T09:05:00",
    payment_method_title: "Plată Ramburs la Curier (Numerar sau Card)",
    customer_note: "Rădăcinile ambalate în hidrogel suplimentar.",
    billing: {
      first_name: "Cristina",
      last_name: "Ionescu",
      email: "cristina.ionescu@exemplu.ro",
      phone: "0766445566",
      address_1: "Strada Libertății Nr. 8",
      city: "Brașov",
      state: "BV",
      postcode: "500074",
      country: "RO"
    },
    shipping: {
      first_name: "Cristina",
      last_name: "Ionescu",
      email: "cristina.ionescu@exemplu.ro",
      phone: "0766445566",
      address_1: "Strada Libertății Nr. 8",
      city: "Brașov",
      state: "BV",
      postcode: "500074",
      country: "RO"
    },
    line_items: [
      { id: 6, name: "Cireș Stella", product_id: 122, quantity: 4, price: 35, subtotal: "140.00", total: "140.00" },
      { id: 7, name: "Prun Stanley", product_id: 115, quantity: 4, price: 35, subtotal: "140.00", total: "140.00" }
    ]
  },
  {
    id: 1044,
    status: "shipped",
    currency: "RON",
    total: "134.00",
    date_created: "2026-11-25T14:50:00",
    payment_method_title: "Plată Ramburs la Curier (Numerar sau Card)",
    customer_note: "",
    billing: {
      first_name: "Vasile",
      last_name: "Marin",
      email: "vasile.marin@exemplu.ro",
      phone: "0733112244",
      address_1: "Strada Horea Nr. 19",
      city: "Târgu Mureș",
      state: "MS",
      postcode: "540034",
      country: "RO"
    },
    shipping: {
      first_name: "Vasile",
      last_name: "Marin",
      email: "vasile.marin@exemplu.ro",
      phone: "0733112244",
      address_1: "Strada Horea Nr. 19",
      city: "Târgu Mureș",
      state: "MS",
      postcode: "540034",
      country: "RO"
    },
    line_items: [
      { id: 8, name: "Trandafir Double Delight", product_id: 202, quantity: 4, price: 26, subtotal: "104.00", total: "104.00" }
    ]
  },
  {
    id: 1043,
    status: "completed",
    currency: "RON",
    total: "290.00",
    date_created: "2026-11-22T12:10:00",
    payment_method_title: "Plată Ramburs la Curier (Numerar sau Card)",
    customer_note: "",
    billing: {
      first_name: "Radu",
      last_name: "Stanciu",
      email: "radu.stanciu@exemplu.ro",
      phone: "0740556677",
      address_1: "Calea Moților Nr. 67",
      city: "Timișoara",
      state: "TM",
      postcode: "300254",
      country: "RO"
    },
    shipping: {
      first_name: "Radu",
      last_name: "Stanciu",
      email: "radu.stanciu@exemplu.ro",
      phone: "0740556677",
      address_1: "Calea Moților Nr. 67",
      city: "Timișoara",
      state: "TM",
      postcode: "300254",
      country: "RO"
    },
    line_items: [
      { id: 9, name: "Trandafir Peace (Gloria Dei)", product_id: 203, quantity: 10, price: 26, subtotal: "260.00", total: "260.00" }
    ]
  }
]

export const DEMO_ADMIN_MESSAGES: ContactMessage[] = [
  {
    id: 101,
    name: "Maria Georgescu",
    email: "maria.georgescu@exemplu.ro",
    phone: "0745112233",
    message: "Bună ziua! Doresc să înființez o livadă familială de 40 de pomi fructiferi (meri, peri și pruni) în județul Cluj. Îmi puteți recomanda o schemă de polenizare și perioada optimă pentru plantarea de toamnă?",
    status: "unread",
    email_sent: true,
    created_at: "2026-11-29T09:30:00"
  },
  {
    id: 102,
    name: "Alexandru Radu",
    email: "alex.radu@exemplu.ro",
    phone: "0721334455",
    message: "Salutare! Trandafirii urcători din catalog se livrează cu rădăcina în hidrogel? Vreau să comand 12 bucăți pentru o pergolă.",
    status: "unread",
    email_sent: true,
    created_at: "2026-11-28T14:20:00"
  },
  {
    id: 103,
    name: "IoanMoldovan",
    email: "ioan.moldovan@exemplu.ro",
    phone: "0765998877",
    message: "Vă mulțumesc pentru coletul primit săptămâna trecută! Toți cei 15 trandafiri teahibrizi au ajuns în stare impecabilă, cu rădăcini foarte viguroase.",
    status: "replied",
    email_sent: true,
    created_at: "2026-11-25T11:10:00",
    read_at: "2026-11-25T11:45:00",
    reply_message: "Vă mulțumim din suflet pentru încredere! Vă dorim mult spor la grădinărit și o înflorire bogată în primăvară.",
    replied_at: "2026-11-25T11:50:00",
    replied_by: "Pepiniera Ciumbrud"
  }
]

export const DEMO_ADMIN_SETTINGS: SiteSettings = {
  site_title: "Pepiniera Ciumbrud",
  site_tagline: "Pepiniera de familie din 2000",
  site_description: "Producător autorizat de material săditor pomicol, trandafiri și plante ornamentale de cea mai bună calitate, aclimatizate pentru România.",
  logo_url: "/logo.jpg",
  contact_phone: "+40 765 152 832",
  contact_email: "contact@pepinieraciumbrud.ro",
  contact_address: "Sat Ciumbrud, Jud. Alba, România",
  schedule_weekdays: "Luni – Vineri: 08:00 – 17:00",
  schedule_saturday: "Sâmbătă: 08:00 – 13:00",
  schedule_sunday: "Duminică: Închis",
  schedule_notes: "Comenzile se pot plasa direct prin magazinul online la orice oră. Expedierea se face în ordinea primirii comenzilor.",
  footer_copyright: "Pepiniera Ciumbrud. Toate drepturile rezervate.",
  shipping_cost: "30",
  company_legal_name: "S.C. Pepiniera Ciumbrud S.R.L.",
  company_cui: "RO12345678",
  company_reg_com: "J01/123/2000",
  company_authorization: "AB 1234 / 0000"
}
