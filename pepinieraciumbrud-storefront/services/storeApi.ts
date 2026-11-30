import type { Product } from '~/types/product'
import type { Category } from '~/types/category'
import type { Cart, CartItem } from '~/types/cart'
import { DEMO_PRODUCTS, DEMO_CATEGORIES } from '~/data/demoCatalog'

type RequestCountListener = (count: number) => void
let inFlightRequests = 0
const listeners = new Set<RequestCountListener>()

const notifyListeners = () => {
  listeners.forEach((fn) => {
    try {
      fn(inFlightRequests)
    } catch {
      // ignore listener errors
    }
  })
}

export const trackRequestStart = () => {
  inFlightRequests++
  notifyListeners()
}

export const trackRequestEnd = () => {
  inFlightRequests = Math.max(0, inFlightRequests - 1)
  notifyListeners()
}

export const getActiveRequestCount = () => inFlightRequests

export const onRequestCountChange = (fn: RequestCountListener) => {
  listeners.add(fn)
  fn(inFlightRequests)
  return () => {
    listeners.delete(fn)
  }
}

const DEMO_CART_STORAGE_KEY = 'pcs_demo_cart_items'
const DEMO_ORDERS_STORAGE_KEY = 'pcs_demo_orders'

interface DemoStoredCartItem {
  id: number
  quantity: number
}

const createEmptyDemoCart = (): Cart => ({
  items: [],
  coupons: [],
  fees: [],
  totals: {
    total_items: '0',
    total_items_tax: '0',
    total_fees: '0',
    total_fees_tax: '0',
    total_discount: '0',
    total_discount_tax: '0',
    total_shipping: '0',
    total_shipping_tax: '0',
    total_price: '0',
    total_tax: '0',
    tax_lines: [],
    currency_code: 'RON',
    currency_symbol: 'lei',
    currency_minor_unit: 2,
    currency_decimal_separator: ',',
    currency_thousand_separator: '.',
    currency_prefix: '',
    currency_suffix: ' lei'
  },
  shipping_address: {},
  billing_address: {},
  needs_payment: false,
  needs_shipping: false,
  payment_requirements: ['products'],
  has_calculated_shipping: true,
  shipping_rates: [],
  items_count: 0,
  items_weight: 0,
  cross_sells: [],
  errors: [],
  payment_methods: ['cod'],
  extensions: {}
})

const normalizeRo = (str: string): string =>
  (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

export class StoreApiService {
  private isDemoMode(): boolean {
    try {
      const config = useRuntimeConfig()
      return Boolean((config?.public as any)?.demoMode)
    } catch {
      return false
    }
  }

  private getApiBase(): string {
    const config = useRuntimeConfig()
    return config.public.apiBase || 'http://localhost/pepinieraciumbrudV2/pepinieraciumbrudshop/wp-json/wc/store/v1'
  }

  private loadDemoStoredItems(): DemoStoredCartItem[] {
    if (typeof localStorage === 'undefined') return []
    try {
      const raw = localStorage.getItem(DEMO_CART_STORAGE_KEY)
      if (!raw) return []
      const parsed = JSON.parse(raw)
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  }

  private saveDemoStoredItems(items: DemoStoredCartItem[]): void {
    if (typeof localStorage === 'undefined') return
    try {
      localStorage.setItem(DEMO_CART_STORAGE_KEY, JSON.stringify(items))
    } catch {
      // ignore storage errors
    }
  }

  private buildDemoCart(storedItems: DemoStoredCartItem[]): Cart {
    const cart = createEmptyDemoCart()
    const cartItems: CartItem[] = []

    for (const entry of storedItems) {
      const product = DEMO_PRODUCTS.find((p) => p.id === entry.id)
      if (!product || entry.quantity <= 0) continue

      const unitPriceMinor = parseInt(product.prices?.price || product.prices?.regular_price || '2500', 10)
      const regularMinor = parseInt(product.prices?.regular_price || String(unitPriceMinor), 10)
      const saleMinor = parseInt(product.prices?.sale_price || String(unitPriceMinor), 10)
      const lineTotalMinor = unitPriceMinor * entry.quantity
      const maxLimit = product.quantity_limit || product.add_to_cart?.maximum || 99

      cartItems.push({
        key: `item_${product.id}`,
        id: product.id,
        type: 'simple',
        quantity: entry.quantity,
        quantity_limits: {
          minimum: 1,
          maximum: maxLimit,
          multiple_of: 1,
          editable: true
        },
        name: product.name,
        short_description: product.short_description,
        description: product.description,
        sku: product.sku,
        low_stock_remaining: product.low_stock_remaining,
        backorders_allowed: false,
        show_backorder_badge: false,
        sold_individually: product.sold_individually,
        permalink: `/produse/${product.slug}`,
        images: product.images,
        variation: [],
        item_data: [],
        prices: {
          price: String(unitPriceMinor),
          regular_price: String(regularMinor),
          sale_price: String(saleMinor),
          price_range: null,
          currency_code: 'RON',
          currency_symbol: 'lei',
          currency_minor_unit: 2,
          currency_decimal_separator: ',',
          currency_thousand_separator: '.',
          currency_prefix: '',
          currency_suffix: ' lei',
          raw_prices: {
            precision: 6,
            price: String(unitPriceMinor * 10000),
            regular_price: String(regularMinor * 10000),
            sale_price: String(saleMinor * 10000)
          }
        },
        totals: {
          line_subtotal: String(lineTotalMinor),
          line_subtotal_tax: '0',
          line_total: String(lineTotalMinor),
          line_total_tax: '0',
          currency_code: 'RON',
          currency_symbol: 'lei',
          currency_minor_unit: 2,
          currency_decimal_separator: ',',
          currency_thousand_separator: '.',
          currency_prefix: '',
          currency_suffix: ' lei'
        },
        catalog_visibility: 'visible',
        extensions: {}
      })
    }

    const totalCount = cartItems.reduce((acc, item) => acc + item.quantity, 0)
    const totalMinor = cartItems.reduce((acc, item) => acc + parseInt(item.totals.line_total || '0', 10), 0)
    const shippingMinor = totalCount > 0 ? 3000 : 0

    cart.items = cartItems
    cart.items_count = totalCount
    cart.needs_payment = totalCount > 0
    cart.needs_shipping = totalCount > 0
    cart.totals.total_items = String(totalMinor)
    cart.totals.total_shipping = String(shippingMinor)
    cart.totals.total_price = String(totalMinor + shippingMinor)

    return cart
  }

  private filterDemoProducts(params: Record<string, any> = {}): Product[] {
    let items = [...DEMO_PRODUCTS]

    if (params.slug) {
      const targetSlug = String(params.slug).trim().toLowerCase()
      return items.filter((p) => p.slug.toLowerCase() === targetSlug)
    }

    if (params.category) {
      const catParam = String(params.category).trim().toLowerCase()
      // Match direct category slug or any child category of that parent category
      const matchedCat = DEMO_CATEGORIES.find(
        (c) => c.slug.toLowerCase() === catParam || String(c.id) === catParam
      )
      const allowedSlugs = new Set<string>([catParam])
      if (matchedCat) {
        allowedSlugs.add(matchedCat.slug.toLowerCase())
        for (const child of DEMO_CATEGORIES) {
          if (child.parent === matchedCat.id) {
            allowedSlugs.add(child.slug.toLowerCase())
          }
        }
      }
      items = items.filter((p) =>
        (p.categories || []).some((c) => allowedSlugs.has((c.slug || '').toLowerCase()) || String(c.id) === catParam)
      )
    }

    if (params.stock_status === 'instock') {
      items = items.filter((p) => p.is_in_stock)
    }

    if (params.search) {
      const q = normalizeRo(String(params.search).trim())
      if (q) {
        items = items.filter((p) => {
          const haystack = normalizeRo(
            `${p.name} ${p.short_description} ${p.description} ${(p.categories || []).map((c) => c.name).join(' ')}`
          )
          return haystack.includes(q)
        })
      }
    }

    if (params.color) {
      const targetColor = normalizeRo(String(params.color).trim())
      items = items.filter((p) =>
        (p.attributes || []).some(
          (a: any) =>
            normalizeRo(a.name).includes('culoare') &&
            (a.terms || []).some((t: any) => normalizeRo(t.name) === targetColor || normalizeRo(t.name).includes(targetColor))
        )
      )
    }

    if (params.fragrance) {
      const targetFrag = normalizeRo(String(params.fragrance).trim())
      items = items.filter((p) =>
        (p.attributes || []).some(
          (a: any) =>
            normalizeRo(a.name).includes('parfum') &&
            (a.terms || []).some((t: any) => normalizeRo(t.name) === targetFrag || normalizeRo(t.name).includes(targetFrag))
        )
      )
    }

    if (params.min_price !== undefined && params.min_price !== null && params.min_price !== '') {
      const minMinor = Number(params.min_price)
      if (!isNaN(minMinor)) {
        items = items.filter((p) => parseInt(p.prices?.price || '0', 10) >= minMinor)
      }
    }

    if (params.max_price !== undefined && params.max_price !== null && params.max_price !== '') {
      const maxMinor = Number(params.max_price)
      if (!isNaN(maxMinor)) {
        items = items.filter((p) => parseInt(p.prices?.price || '0', 10) <= maxMinor)
      }
    }

    const orderby = String(params.orderby || 'date').toLowerCase()
    const order = String(params.order || 'desc').toLowerCase()

    if (orderby === 'price') {
      items.sort((a, b) => {
        const pa = parseInt(a.prices?.price || '0', 10)
        const pb = parseInt(b.prices?.price || '0', 10)
        return order === 'asc' ? pa - pb : pb - pa
      })
    } else if (orderby === 'title') {
      items.sort((a, b) => {
        const cmp = a.name.localeCompare(b.name, 'ro')
        return order === 'desc' ? -cmp : cmp
      })
    } else {
      // Default recommended order: roses first, then in-stock items
      items.sort((a, b) => {
        const aRose = (a.categories || []).some((c) => c.slug === 'trandafiri')
        const bRose = (b.categories || []).some((c) => c.slug === 'trandafiri')
        if (aRose !== bRose) return aRose ? -1 : 1
        return 0
      })
    }

    return items
  }

  private getNonce(): string {
    if (import.meta.client) {
      return localStorage.getItem('wc_store_nonce') || ''
    }
    return ''
  }

  private setNonce(nonce: string) {
    if (import.meta.client && nonce) {
      localStorage.setItem('wc_store_nonce', nonce)
    }
  }

  private getCartToken(): string {
    if (import.meta.client) {
      return localStorage.getItem('wc_cart_token') || ''
    }
    return ''
  }

  private setCartToken(token: string) {
    if (import.meta.client && token) {
      localStorage.setItem('wc_cart_token', token)
    }
  }

  private async fetchWithHeaders<T>(url: string, options: any = {}, requireSession: boolean = false): Promise<T> {
    const headers: Record<string, string> = {
      'Accept': 'application/json',
      'Cache-Control': 'no-cache, no-store',
      'Pragma': 'no-cache',
      ...(options.headers || {})
    }

    if (requireSession) {
      const nonce = this.getNonce()
      const cartToken = this.getCartToken()
      if (nonce) {
        headers['Nonce'] = nonce
      }
      if (cartToken) {
        headers['Cart-Token'] = cartToken
      }
    }

    trackRequestStart()
    try {
      const response = await $fetch.raw<T>(url, {
        ...options,
        headers,
        cache: 'no-cache',
        credentials: 'include'
      })

      const newNonce = response.headers.get('Nonce') || response.headers.get('X-WC-Store-API-Nonce')
      if (newNonce) {
        this.setNonce(newNonce)
      }

      const newCartToken = response.headers.get('Cart-Token')
      if (newCartToken) {
        this.setCartToken(newCartToken)
      }

      return response._data as T
    } catch (err: any) {
      console.warn(`[StoreApi] Request failed for ${url}:`, err.message || err)
      throw err
    } finally {
      trackRequestEnd()
    }
  }

  async getProducts(params: Record<string, any> = {}): Promise<Product[]> {
    if (this.isDemoMode()) {
      const filtered = this.filterDemoProducts(params)
      const perPage = parseInt(String(params.per_page || '100'), 10) || 100
      const page = parseInt(String(params.page || '1'), 10) || 1
      const start = (page - 1) * perPage
      return filtered.slice(start, start + perPage)
    }

    const base = this.getApiBase()
    const query = new URLSearchParams()
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') {
        query.append(k, String(v))
      }
    })
    const url = `${base}/products${query.toString() ? `?${query.toString()}` : ''}`
    return this.fetchWithHeaders<Product[]>(url, {}, false)
  }

  async getProductsPaged(params: Record<string, any> = {}): Promise<{ items: Product[]; total: number; totalPages: number }> {
    if (this.isDemoMode()) {
      const filtered = this.filterDemoProducts(params)
      const perPage = parseInt(String(params.per_page || '21'), 10) || 21
      const page = parseInt(String(params.page || '1'), 10) || 1
      const start = (page - 1) * perPage
      const items = filtered.slice(start, start + perPage)
      const total = filtered.length
      const totalPages = Math.max(1, Math.ceil(total / perPage))
      return { items, total, totalPages }
    }

    const base = this.getApiBase()
    const query = new URLSearchParams()
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') {
        query.append(k, String(v))
      }
    })
    trackRequestStart()
    try {
      const response = await $fetch.raw<Product[]>(`${base}/products${query.toString() ? `?${query.toString()}` : ''}`, {
        headers: {
          'Accept': 'application/json',
          'Cache-Control': 'no-cache, no-store',
          'Pragma': 'no-cache'
        },
        cache: 'no-cache',
        credentials: 'include'
      })
      const items = (response._data as Product[]) || []
      return {
        items,
        total: parseInt(response.headers.get('X-WP-Total') || String(items.length), 10),
        totalPages: parseInt(response.headers.get('X-WP-TotalPages') || '1', 10)
      }
    } finally {
      trackRequestEnd()
    }
  }

  async getProduct(id: number): Promise<Product> {
    if (this.isDemoMode()) {
      const found = DEMO_PRODUCTS.find((p) => p.id === Number(id))
      if (!found) throw new Error('Produsul nu a fost găsit.')
      return found
    }

    const base = this.getApiBase()
    return this.fetchWithHeaders<Product>(`${base}/products/${id}`, {}, false)
  }

  async getProductBySlug(slug: string): Promise<Product | null> {
    if (this.isDemoMode()) {
      const target = String(slug || '').trim().toLowerCase()
      return DEMO_PRODUCTS.find((p) => p.slug.toLowerCase() === target) || null
    }

    const base = this.getApiBase()
    const products = await this.fetchWithHeaders<Product[]>(`${base}/products?slug=${encodeURIComponent(slug)}`, {}, false)
    return products && products.length > 0 ? products[0] : null
  }

  async getCategories(params: Record<string, any> = {}): Promise<Category[]> {
    if (this.isDemoMode()) {
      return [...DEMO_CATEGORIES]
    }

    const base = this.getApiBase()
    const query = new URLSearchParams()
    const finalParams = { per_page: 100, hide_empty: false, ...params }
    Object.entries(finalParams).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') {
        query.append(k, String(v))
      }
    })
    const url = `${base}/products/categories${query.toString() ? `?${query.toString()}` : ''}`
    return this.fetchWithHeaders<Category[]>(url, {}, false)
  }

  async getCart(): Promise<Cart> {
    if (this.isDemoMode()) {
      const stored = this.loadDemoStoredItems()
      return this.buildDemoCart(stored)
    }

    const base = this.getApiBase()
    return this.fetchWithHeaders<Cart>(`${base}/cart`, {}, true)
  }

  async addToCart(productId: number, quantity: number = 1): Promise<Cart> {
    if (this.isDemoMode()) {
      const product = DEMO_PRODUCTS.find((p) => p.id === Number(productId))
      if (!product) {
        throw new Error('Produsul selectat nu există în catalog.')
      }
      if (!product.is_in_stock) {
        throw new Error(`Produsul „${product.name}” nu mai este în stoc.`)
      }

      const stored = this.loadDemoStoredItems()
      const existing = stored.find((i) => i.id === product.id)
      const currentQty = existing ? existing.quantity : 0
      const maxLimit = product.quantity_limit || product.add_to_cart?.maximum || 99
      if (currentQty + quantity > maxLimit) {
        throw new Error(
          `Nu poți să adaugi cantitatea „${product.name}” în coș deoarece stocul este insuficient (${maxLimit} disponibile).`
        )
      }

      if (existing) {
        existing.quantity += quantity
      } else {
        stored.push({ id: product.id, quantity })
      }
      this.saveDemoStoredItems(stored)
      return this.buildDemoCart(stored)
    }

    const base = this.getApiBase()
    return this.fetchWithHeaders<Cart>(`${base}/cart/add-item`, {
      method: 'POST',
      body: {
        id: productId,
        quantity
      }
    }, true)
  }

  async updateCartItem(itemKey: string, quantity: number): Promise<Cart> {
    if (this.isDemoMode()) {
      const stored = this.loadDemoStoredItems()
      const targetId = parseInt(String(itemKey).replace(/^item_/, ''), 10)
      const existing = stored.find((i) => i.id === targetId)
      if (existing) {
        const product = DEMO_PRODUCTS.find((p) => p.id === targetId)
        const maxLimit = product?.quantity_limit || product?.add_to_cart?.maximum || 99
        if (quantity > maxLimit) {
          throw new Error(
            `Cantitatea maximă de "${product?.name || 'produs'}" permisă în coș este ${maxLimit}`
          )
        }
        existing.quantity = quantity
      }
      const cleaned = stored.filter((i) => i.quantity > 0)
      this.saveDemoStoredItems(cleaned)
      return this.buildDemoCart(cleaned)
    }

    const base = this.getApiBase()
    return this.fetchWithHeaders<Cart>(`${base}/cart/update-item`, {
      method: 'POST',
      body: {
        key: itemKey,
        quantity
      }
    }, true)
  }

  async removeCartItem(itemKey: string): Promise<Cart> {
    if (this.isDemoMode()) {
      const targetId = parseInt(String(itemKey).replace(/^item_/, ''), 10)
      const stored = this.loadDemoStoredItems().filter((i) => i.id !== targetId)
      this.saveDemoStoredItems(stored)
      return this.buildDemoCart(stored)
    }

    const base = this.getApiBase()
    return this.fetchWithHeaders<Cart>(`${base}/cart/remove-item`, {
      method: 'POST',
      body: {
        key: itemKey
      }
    }, true)
  }

  async checkout(payload: any): Promise<any> {
    if (this.isDemoMode()) {
      const stored = this.loadDemoStoredItems()
      const currentCart = this.buildDemoCart(stored)
      const orderId = Math.floor(1050 + Math.random() * 900)
      const totalRon = (parseInt(currentCart.totals.total_price || '0', 10) / 100).toFixed(2)

      // Persist the demo order in localStorage so the Admin Panel demo can also display it!
      if (typeof localStorage !== 'undefined') {
        try {
          const existingRaw = localStorage.getItem(DEMO_ORDERS_STORAGE_KEY)
          const existingOrders = existingRaw ? JSON.parse(existingRaw) : []
          const newOrder = {
            id: orderId,
            status: 'pending',
            currency: 'RON',
            total: totalRon,
            date_created: new Date().toISOString(),
            billing: payload?.billing_address || {},
            shipping: payload?.shipping_address || payload?.billing_address || {},
            payment_method_title: 'Plată Ramburs la Curier (Numerar sau Card)',
            customer_note: payload?.customer_note || '',
            line_items: currentCart.items.map((item, idx) => {
              const unitPrice = parseInt(item.prices.price || '0', 10) / 100
              const lineTotal = (parseInt(item.totals.line_total || '0', 10) / 100).toFixed(2)
              return {
                id: idx + 1,
                name: item.name,
                product_id: item.id,
                quantity: item.quantity,
                subtotal: lineTotal,
                total: lineTotal,
                price: unitPrice
              }
            })
          }
          localStorage.setItem(DEMO_ORDERS_STORAGE_KEY, JSON.stringify([newOrder, ...existingOrders]))
        } catch {
          // ignore storage errors
        }
      }

      this.saveDemoStoredItems([])
      return {
        order_id: orderId,
        id: orderId,
        status: 'pending',
        payment_method: payload?.payment_method || 'cod',
        billing_address: payload?.billing_address,
        shipping_address: payload?.shipping_address,
        customer_note: payload?.customer_note
      }
    }

    const base = this.getApiBase()
    return this.fetchWithHeaders<any>(`${base}/checkout`, {
      method: 'POST',
      body: payload
    }, true)
  }
}

export const storeApi = new StoreApiService()

