import type { AxiosAdapter, AxiosResponse } from 'axios'
import {
  DEMO_ADMIN_CATEGORIES,
  DEMO_ADMIN_PRODUCTS,
  DEMO_ADMIN_ORDERS,
  DEMO_ADMIN_MESSAGES,
  DEMO_ADMIN_SETTINGS
} from '@/data/demoData'
import type { Product, InventoryItem } from '@/types/product'
import type { Category } from '@/types/category'
import type { Order } from '@/types/order'
import type { ContactMessage } from '@/types/message'
import type { SiteSettings } from '@/types/settings'

const STORAGE_KEYS = {
  PRODUCTS: 'pcs_demo_admin_products',
  CATEGORIES: 'pcs_demo_admin_categories',
  ORDERS: 'pcs_demo_orders',
  NOTES: 'pcs_demo_order_notes',
  MESSAGES: 'pcs_demo_messages',
  SETTINGS: 'pcs_demo_settings'
}

const loadFromStorage = <T>(key: string, fallback: T): T => {
  if (typeof localStorage === 'undefined') return structuredClone(fallback)
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return structuredClone(fallback)
    return JSON.parse(raw) as T
  } catch {
    return structuredClone(fallback)
  }
}

const saveToStorage = <T>(key: string, data: T): void => {
  if (typeof localStorage === 'undefined') return
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch {
    // ignore quota errors
  }
}

const getProducts = (): Product[] => {
  return loadFromStorage<Product[]>(STORAGE_KEYS.PRODUCTS, DEMO_ADMIN_PRODUCTS)
}

const saveProducts = (items: Product[]): void => {
  saveToStorage(STORAGE_KEYS.PRODUCTS, items)
}

const getCategories = (): Category[] => {
  return loadFromStorage<Category[]>(STORAGE_KEYS.CATEGORIES, DEMO_ADMIN_CATEGORIES)
}

const saveCategories = (items: Category[]): void => {
  saveToStorage(STORAGE_KEYS.CATEGORIES, items)
}

const getOrders = (): Order[] => {
  if (typeof localStorage === 'undefined') return structuredClone(DEMO_ADMIN_ORDERS)
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ORDERS)
    if (!raw) {
      saveToStorage(STORAGE_KEYS.ORDERS, DEMO_ADMIN_ORDERS)
      return structuredClone(DEMO_ADMIN_ORDERS)
    }
    const stored = JSON.parse(raw) as Order[]
    // Merge any new storefront orders with baseline demo orders
    const existingIds = new Set(stored.map((o) => o.id))
    const merged = [...stored]
    for (const baseOrder of DEMO_ADMIN_ORDERS) {
      if (!existingIds.has(baseOrder.id)) {
        merged.push(baseOrder)
      }
    }
    return merged
  } catch {
    return structuredClone(DEMO_ADMIN_ORDERS)
  }
}

const saveOrders = (items: Order[]): void => {
  saveToStorage(STORAGE_KEYS.ORDERS, items)
}

const getOrderNotesMap = (): Record<string, Array<{ id: number; note: string; date_created: string }>> => {
  return loadFromStorage<Record<string, Array<{ id: number; note: string; date_created: string }>>>(
    STORAGE_KEYS.NOTES,
    {}
  )
}

const saveOrderNotesMap = (map: Record<string, Array<{ id: number; note: string; date_created: string }>>): void => {
  saveToStorage(STORAGE_KEYS.NOTES, map)
}

const getMessages = (): ContactMessage[] => {
  if (typeof localStorage === 'undefined') return structuredClone(DEMO_ADMIN_MESSAGES)
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.MESSAGES)
    if (!raw) {
      saveToStorage(STORAGE_KEYS.MESSAGES, DEMO_ADMIN_MESSAGES)
      return structuredClone(DEMO_ADMIN_MESSAGES)
    }
    const stored = JSON.parse(raw) as ContactMessage[]
    const existingIds = new Set(stored.map((m) => m.id))
    const merged = [...stored]
    for (const baseMsg of DEMO_ADMIN_MESSAGES) {
      if (!existingIds.has(baseMsg.id)) {
        merged.push(baseMsg)
      }
    }
    return merged
  } catch {
    return structuredClone(DEMO_ADMIN_MESSAGES)
  }
}

const saveMessages = (items: ContactMessage[]): void => {
  saveToStorage(STORAGE_KEYS.MESSAGES, items)
}

const getSettings = (): SiteSettings => {
  return loadFromStorage<SiteSettings>(STORAGE_KEYS.SETTINGS, DEMO_ADMIN_SETTINGS)
}

const saveSettings = (settings: SiteSettings): void => {
  saveToStorage(STORAGE_KEYS.SETTINGS, settings)
}

const buildTrafficStats = (period: string = '30d') => {
  const days = period === 'today' ? 1 : period === '7d' ? 7 : period === '90d' ? 90 : 30
  const daily = []
  const now = new Date()
  let totalUnique = 0
  let totalViews = 0

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now)
    d.setDate(now.getDate() - i)
    const iso = d.toISOString().slice(0, 10)
    const baseVisitors = 42 + ((i * 17) % 35)
    const baseViews = baseVisitors * 3 + ((i * 11) % 28)
    totalUnique += baseVisitors
    totalViews += baseViews
    daily.push({
      date: iso,
      label: iso,
      unique_visitors: baseVisitors,
      pageviews: baseViews
    })
  }

  const ordersCount = getOrders().length
  const conversionRate = totalUnique > 0 ? Number(((ordersCount / totalUnique) * 100).toFixed(2)) : 2.4

  return {
    period,
    date_range: {
      start_date: daily[0]?.date || '2026-11-01',
      end_date: daily[daily.length - 1]?.date || '2026-11-29',
      days
    },
    summary: {
      unique_visitors: totalUnique,
      total_pageviews: totalViews,
      pages_per_visitor: Number((totalViews / Math.max(1, totalUnique)).toFixed(1)),
      orders_count: ordersCount,
      conversion_rate: conversionRate,
      previous_unique_visitors: Math.round(totalUnique * 0.84),
      previous_total_pageviews: Math.round(totalViews * 0.86),
      today_visitors: daily[daily.length - 1]?.unique_visitors || 58,
      today_pageviews: daily[daily.length - 1]?.pageviews || 184
    },
    daily,
    top_pages: [
      { page_path: '/', page_title: 'Acasă – Pepiniera Ciumbrud', pageviews: Math.round(totalViews * 0.32), unique_visitors: Math.round(totalUnique * 0.45), share_percent: 32 },
      { page_path: '/produse?category=trandafiri', page_title: 'Colecția de Trandafiri Altoiți', pageviews: Math.round(totalViews * 0.24), unique_visitors: Math.round(totalUnique * 0.34), share_percent: 24 },
      { page_path: '/produse?category=pomi-fructiferi', page_title: 'Pomi Fructiferi Certificați', pageviews: Math.round(totalViews * 0.18), unique_visitors: Math.round(totalUnique * 0.25), share_percent: 18 },
      { page_path: '/produse/trandafir-eiffel-tower', page_title: 'Trandafir Eiffel Tower', pageviews: Math.round(totalViews * 0.11), unique_visitors: Math.round(totalUnique * 0.14), share_percent: 11 },
      { page_path: '/despre-noi', page_title: 'Tradiția Ciumbrud – Despre Noi', pageviews: Math.round(totalViews * 0.08), unique_visitors: Math.round(totalUnique * 0.11), share_percent: 8 },
      { page_path: '/contact', page_title: 'Contact & Hartă Pepinieră', pageviews: Math.round(totalViews * 0.07), unique_visitors: Math.round(totalUnique * 0.09), share_percent: 7 }
    ],
    referrers: [
      { source: 'Google Search (Organic)', pageviews: Math.round(totalViews * 0.52), unique_visitors: Math.round(totalUnique * 0.52), share_percent: 52 },
      { source: 'Direct', pageviews: Math.round(totalViews * 0.26), unique_visitors: Math.round(totalUnique * 0.26), share_percent: 26 },
      { source: 'Facebook / Instagram', pageviews: Math.round(totalViews * 0.16), unique_visitors: Math.round(totalUnique * 0.16), share_percent: 16 },
      { source: 'YouTube Grădinărit', pageviews: Math.round(totalViews * 0.06), unique_visitors: Math.round(totalUnique * 0.06), share_percent: 6 }
    ],
    devices: [
      { device_type: 'mobile', label: 'Telefon Mobil', pageviews: Math.round(totalViews * 0.68), unique_visitors: Math.round(totalUnique * 0.68), share_percent: 68 },
      { device_type: 'desktop', label: 'Desktop / Laptop', pageviews: Math.round(totalViews * 0.27), unique_visitors: Math.round(totalUnique * 0.27), share_percent: 27 },
      { device_type: 'tablet', label: 'Tabletă', pageviews: Math.round(totalViews * 0.05), unique_visitors: Math.round(totalUnique * 0.05), share_percent: 5 }
    ],
    locations: [
      { country_code: 'RO', country_name: 'România', region_name: 'Cluj', city_name: 'Cluj-Napoca', label: 'Cluj-Napoca, Cluj', pageviews: Math.round(totalViews * 0.22), unique_visitors: Math.round(totalUnique * 0.22), share_percent: 22 },
      { country_code: 'RO', country_name: 'România', region_name: 'Alba', city_name: 'Alba Iulia / Aiud', label: 'Alba Iulia & Ciumbrud, Alba', pageviews: Math.round(totalViews * 0.19), unique_visitors: Math.round(totalUnique * 0.19), share_percent: 19 },
      { country_code: 'RO', country_name: 'România', region_name: 'București', city_name: 'București', label: 'București & Ilfov', pageviews: Math.round(totalViews * 0.18), unique_visitors: Math.round(totalUnique * 0.18), share_percent: 18 },
      { country_code: 'RO', country_name: 'România', region_name: 'Sibiu', city_name: 'Sibiu', label: 'Sibiu, Sibiu', pageviews: Math.round(totalViews * 0.15), unique_visitors: Math.round(totalUnique * 0.15), share_percent: 15 },
      { country_code: 'RO', country_name: 'România', region_name: 'Timiș', city_name: 'Timișoara', label: 'Timișoara, Timiș', pageviews: Math.round(totalViews * 0.14), unique_visitors: Math.round(totalUnique * 0.14), share_percent: 14 },
      { country_code: 'RO', country_name: 'România', region_name: 'Brașov', city_name: 'Brașov', label: 'Brașov, Brașov', pageviews: Math.round(totalViews * 0.12), unique_visitors: Math.round(totalUnique * 0.12), share_percent: 12 }
    ]
  }
}

const parseBody = (data: any): any => {
  if (!data) return {}
  if (typeof data === 'string') {
    try {
      return JSON.parse(data)
    } catch {
      return {}
    }
  }
  return data
}

export const createDemoAdminAdapter = (): AxiosAdapter => {
  return async (config): Promise<AxiosResponse> => {
    const rawUrl = config.url || ''
    const path = rawUrl.replace(/^https?:\/\/[^/]+/, '').replace(/^\/?wp-json\/pcs\/v1/, '')
    const method = (config.method || 'get').toLowerCase()
    const params = config.params || {}
    const body = parseBody(config.data)

    const respond = (data: any, status = 200): AxiosResponse => ({
      data,
      status,
      statusText: status === 201 ? 'Created' : 'OK',
      headers: {},
      config
    })

    // 1. Auth Endpoints
    if (path === '/admin/auth/login' && method === 'post') {
      return respond({
        token: 'demo-jwt-token-pepinieraciumbrud',
        user: {
          id: 1,
          username: body.username || 'pepinieraciumbrud',
          email: 'contact@pepinieraciumbrud.ro',
          first_name: 'Administrator',
          last_name: 'Pepiniera Ciumbrud',
          roles: ['administrator']
        }
      })
    }

    if (path === '/admin/auth/logout' && method === 'post') {
      return respond({ success: true })
    }

    if (path === '/admin/auth/me' && method === 'get') {
      return respond({
        id: 1,
        username: 'pepinieraciumbrud',
        email: 'contact@pepinieraciumbrud.ro',
        first_name: 'Administrator',
        last_name: 'Pepiniera Ciumbrud',
        roles: ['administrator']
      })
    }

    // 2. Dashboard & Inventory
    if (path === '/admin/dashboard' && method === 'get') {
      const products = getProducts()
      const orders = getOrders()
      const statusCounts: Record<string, number> = {}
      for (const o of orders) {
        statusCounts[o.status] = (statusCounts[o.status] || 0) + 1
      }
      return respond({
        products_count: products.length,
        orders_count: orders.length,
        orders_total: Object.entries(statusCounts).map(([slug, total]) => ({ slug, total })),
        products_total: [{ slug: 'publish', total: products.length }]
      })
    }

    if (path === '/admin/inventory' && method === 'get') {
      const products = getProducts()
      const inventory: InventoryItem[] = products.map((p) => {
        const threshold = p.low_stock_amount ?? 5
        const qty = p.stock_quantity ?? (p.stock_status === 'instock' ? 45 : 0)
        return {
          id: p.id,
          name: p.name,
          sku: p.sku || `PC-${p.id}`,
          stock_status: p.stock_status,
          stock_quantity: qty,
          manage_stock: true,
          low_stock_amount: p.low_stock_amount ?? 5,
          effective_threshold: threshold,
          low_stock: p.stock_status === 'instock' && qty > 0 && qty <= threshold,
          price: p.price || p.regular_price || '25.00',
          categories: p.categories,
          image: p.images && p.images[0] ? p.images[0].src : null
        }
      })
      return respond(inventory)
    }

    const invMatch = path.match(/^\/admin\/inventory\/(\d+)$/)
    if (invMatch && method === 'put') {
      const id = Number(invMatch[1])
      const products = getProducts()
      const idx = products.findIndex((p) => p.id === id)
      if (idx !== -1) {
        if (body.stock_quantity !== undefined) products[idx].stock_quantity = body.stock_quantity
        if (body.low_stock_amount !== undefined) products[idx].low_stock_amount = body.low_stock_amount
        if (body.stock_status !== undefined) products[idx].stock_status = body.stock_status
        if (body.manage_stock !== undefined) products[idx].manage_stock = body.manage_stock
        saveProducts(products)
        const p = products[idx]
        const threshold = p.low_stock_amount ?? 5
        const qty = p.stock_quantity ?? 0
        return respond({
          id: p.id,
          name: p.name,
          sku: p.sku,
          stock_status: p.stock_status,
          stock_quantity: qty,
          manage_stock: p.manage_stock,
          low_stock_amount: p.low_stock_amount ?? 5,
          effective_threshold: threshold,
          low_stock: p.stock_status === 'instock' && qty > 0 && qty <= threshold,
          price: p.price
        })
      }
    }

    // 3. Products CRUD
    if (path === '/admin/products' && method === 'get') {
      let products = getProducts()
      if (params.search) {
        const q = String(params.search).toLowerCase().trim()
        products = products.filter(
          (p) => p.name.toLowerCase().includes(q) || (p.sku && p.sku.toLowerCase().includes(q))
        )
      }
      if (params.category) {
        const catId = Number(params.category)
        const allCats = getCategories()
        const allowedIds = new Set<number>([catId])
        for (const c of allCats) {
          if (c.parent === catId) allowedIds.add(c.id)
        }
        products = products.filter((p) => (p.categories || []).some((c) => allowedIds.has(c.id)))
      }
      if (params.per_page) {
        products = products.slice(0, Number(params.per_page) || 50)
      }
      return respond(products)
    }

    if (path === '/admin/products' && method === 'post') {
      const products = getProducts()
      const allCats = getCategories()
      const newId = Math.max(300, ...products.map((p) => p.id)) + 1
      const resolvedCategories = (body.categories || []).map((c: any) => {
        const found = allCats.find((cat) => cat.id === Number(c.id))
        return found ? { id: found.id, name: found.name, slug: found.slug } : { id: Number(c.id), name: 'Categorie' }
      })
      const created: Product = {
        id: newId,
        name: body.name || 'Produs Nou',
        slug: (body.name || 'produs-nou').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        status: body.status || 'publish',
        type: 'simple',
        description: body.description || '',
        short_description: body.short_description || '',
        sku: body.sku || `PC-${newId}`,
        price: body.sale_price || body.regular_price || '25.00',
        regular_price: body.regular_price || '25.00',
        sale_price: body.sale_price || '',
        stock_status: body.stock_status || 'instock',
        stock_quantity: body.stock_quantity ?? 25,
        manage_stock: true,
        low_stock_amount: body.low_stock_amount ?? 5,
        categories: resolvedCategories,
        images: (body.images || []).map((img: any, i: number) => ({
          id: img.id || i + 1,
          src: img.src || '/logo.jpg',
          name: body.name
        }))
      }
      ;(created as any).attributes = body.attributes || []
      products.unshift(created)
      saveProducts(products)
      return respond(created, 201)
    }

    const prodMatch = path.match(/^\/admin\/products\/(\d+)$/)
    if (prodMatch) {
      const id = Number(prodMatch[1])
      const products = getProducts()
      const idx = products.findIndex((p) => p.id === id)

      if (method === 'get') {
        if (idx === -1) throw new Error('Produsul nu a fost găsit.')
        return respond(products[idx])
      }

      if (method === 'put') {
        if (idx === -1) throw new Error('Produsul nu a fost găsit.')
        const allCats = getCategories()
        const resolvedCategories = body.categories
          ? body.categories.map((c: any) => {
              const found = allCats.find((cat) => cat.id === Number(c.id))
              return found ? { id: found.id, name: found.name, slug: found.slug } : { id: Number(c.id), name: 'Categorie' }
            })
          : products[idx].categories

        products[idx] = {
          ...products[idx],
          ...body,
          price: body.sale_price || body.regular_price || products[idx].price,
          categories: resolvedCategories
        }
        saveProducts(products)
        return respond(products[idx])
      }

      if (method === 'delete') {
        const filtered = products.filter((p) => p.id !== id)
        saveProducts(filtered)
        return respond({ deleted: true, id })
      }
    }

    // 4. Categories CRUD
    if (path === '/admin/categories' && method === 'get') {
      return respond(getCategories())
    }

    if (path === '/admin/categories' && method === 'post') {
      const categories = getCategories()
      const newId = Math.max(100, ...categories.map((c) => c.id)) + 1
      const created: Category = {
        id: newId,
        name: body.name || 'Categorie Nouă',
        slug: (body.name || 'categorie-noua').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        parent: Number(body.parent) || 0,
        description: body.description || '',
        count: 0,
        image: body.image?.src ? { id: body.image.id || newId, src: body.image.src, name: body.name } : null
      }
      categories.push(created)
      saveCategories(categories)
      return respond(created, 201)
    }

    const catMatch = path.match(/^\/admin\/categories\/(\d+)$/)
    if (catMatch) {
      const id = Number(catMatch[1])
      const categories = getCategories()
      const idx = categories.findIndex((c) => c.id === id)

      if (method === 'get') {
        if (idx === -1) throw new Error('Categoria nu a fost găsită.')
        return respond(categories[idx])
      }

      if (method === 'put') {
        if (idx === -1) throw new Error('Categoria nu a fost găsită.')
        categories[idx] = {
          ...categories[idx],
          name: body.name ?? categories[idx].name,
          parent: body.parent !== undefined ? Number(body.parent) : categories[idx].parent,
          description: body.description ?? categories[idx].description,
          image: body.image !== undefined ? body.image : categories[idx].image
        }
        saveCategories(categories)
        return respond(categories[idx])
      }

      if (method === 'delete') {
        saveCategories(categories.filter((c) => c.id !== id))
        return respond({ deleted: true, id })
      }
    }

    // 5. Orders & Order Notes
    if (path === '/admin/orders' && method === 'get') {
      let orders = getOrders()
      if (params.status && params.status !== 'all') {
        orders = orders.filter((o) => o.status === params.status)
      }
      if (params.per_page) {
        orders = orders.slice(0, Number(params.per_page) || 50)
      }
      return respond(orders)
    }

    const orderNotesMatch = path.match(/^\/admin\/orders\/(\d+)\/notes$/)
    if (orderNotesMatch) {
      const orderId = String(orderNotesMatch[1])
      const notesMap = getOrderNotesMap()
      const currentNotes = notesMap[orderId] || [
        {
          id: 1,
          note: 'Plată la livrare (Ramburs). Comandă înregistrată în sistemul Pepiniera Ciumbrud.',
          date_created: '2026-11-28T10:00:00'
        }
      ]

      if (method === 'get') {
        return respond(currentNotes)
      }

      if (method === 'post') {
        const newNote = {
          id: currentNotes.length + 1,
          note: body.note || '',
          date_created: new Date().toISOString()
        }
        notesMap[orderId] = [newNote, ...currentNotes]
        saveOrderNotesMap(notesMap)
        return respond(newNote, 201)
      }
    }

    const orderMatch = path.match(/^\/admin\/orders\/(\d+)$/)
    if (orderMatch) {
      const id = Number(orderMatch[1])
      const orders = getOrders()
      const idx = orders.findIndex((o) => o.id === id)

      if (method === 'get') {
        if (idx === -1) throw new Error('Comanda nu a fost găsită.')
        return respond(orders[idx])
      }

      if (method === 'put') {
        if (idx === -1) throw new Error('Comanda nu a fost găsită.')
        const oldStatus = orders[idx].status
        orders[idx].status = body.status || orders[idx].status
        saveOrders(orders)

        const notesMap = getOrderNotesMap()
        const orderKey = String(id)
        const existingNotes = notesMap[orderKey] || []
        notesMap[orderKey] = [
          {
            id: existingNotes.length + 1,
            note: `Order status changed from ${oldStatus} to ${orders[idx].status}.`,
            date_created: new Date().toISOString()
          },
          ...existingNotes
        ]
        saveOrderNotesMap(notesMap)
        return respond(orders[idx])
      }
    }

    // 6. Contact Messages
    if (path === '/admin/contact-messages' && method === 'get') {
      const allMessages = getMessages()
      const unreadCount = allMessages.filter((m) => m.status === 'unread').length
      let filtered = [...allMessages]

      if (params.status && params.status !== 'all') {
        filtered = filtered.filter((m) => m.status === params.status)
      }
      if (params.search) {
        const q = String(params.search).toLowerCase().trim()
        filtered = filtered.filter(
          (m) =>
            m.name.toLowerCase().includes(q) ||
            m.email.toLowerCase().includes(q) ||
            m.message.toLowerCase().includes(q)
        )
      }

      const page = Number(params.page) || 1
      const perPage = Number(params.per_page) || 15
      const start = (page - 1) * perPage
      const items = filtered.slice(start, start + perPage)

      return respond({
        items,
        total: filtered.length,
        page,
        per_page: perPage,
        total_pages: Math.max(1, Math.ceil(filtered.length / perPage)),
        unread_count: unreadCount
      })
    }

    const msgReplyMatch = path.match(/^\/admin\/contact-messages\/(\d+)\/reply$/)
    if (msgReplyMatch && method === 'post') {
      const id = Number(msgReplyMatch[1])
      const messages = getMessages()
      const idx = messages.findIndex((m) => m.id === id)
      if (idx !== -1) {
        messages[idx].status = 'replied'
        messages[idx].reply_message = body.message || ''
        messages[idx].replied_at = new Date().toISOString()
        messages[idx].replied_by = 'Administrator (Demo)'
        saveMessages(messages)
        return respond({
          success: true,
          message: 'Răspunsul a fost salvat și trimis (Mod Demo).',
          email_sent: true,
          item: messages[idx]
        })
      }
    }

    const msgMatch = path.match(/^\/admin\/contact-messages\/(\d+)$/)
    if (msgMatch) {
      const id = Number(msgMatch[1])
      const messages = getMessages()
      const idx = messages.findIndex((m) => m.id === id)

      if (method === 'get') {
        if (idx !== -1) {
          if (messages[idx].status === 'unread') {
            messages[idx].status = 'read'
            messages[idx].read_at = new Date().toISOString()
            saveMessages(messages)
          }
          return respond(messages[idx])
        }
      }

      if (method === 'patch' || method === 'put') {
        if (idx !== -1 && body.status) {
          messages[idx].status = body.status
          saveMessages(messages)
          return respond({ message: 'Status actualizat.', item: messages[idx] })
        }
      }

      if (method === 'delete') {
        saveMessages(messages.filter((m) => m.id !== id))
        return respond({ message: 'Mesaj șters.', id })
      }
    }

    // 7. Settings & Email Status
    if (path === '/admin/settings' && method === 'get') {
      return respond(getSettings())
    }

    if (path === '/admin/settings' && method === 'post') {
      const current = getSettings()
      const updated = { ...current, ...body }
      saveSettings(updated)
      return respond({
        message: 'Setările au fost salvate cu succes (Mod Demo).',
        settings: updated
      })
    }

    if (path === '/admin/email/status' && method === 'get') {
      return respond({
        enabled: true,
        host: 'smtp.pepinieraciumbrud.ro (Demo)',
        port: 587,
        auth: true,
        user: 'contact@pepinieraciumbrud.ro',
        secure: 'tls',
        from: 'contact@pepinieraciumbrud.ro',
        from_name: 'Pepiniera Ciumbrud'
      })
    }

    if (path === '/admin/email/test' && method === 'post') {
      return respond({
        success: true,
        message: `Email de test simulat cu succes către ${body.to || 'contact@pepinieraciumbrud.ro'} (Mod Demo).`,
        config: {
          enabled: true,
          host: 'smtp.pepinieraciumbrud.ro (Demo)',
          port: 587,
          auth: true,
          user: 'contact@pepinieraciumbrud.ro',
          secure: 'tls',
          from: 'contact@pepinieraciumbrud.ro',
          from_name: 'Pepiniera Ciumbrud'
        }
      })
    }

    // 8. Traffic Analytics
    if (path === '/admin/traffic' && method === 'get') {
      return respond(buildTrafficStats(params.period || '30d'))
    }

    // 9. Media Library & Upload
    if (path === '/admin/media' && method === 'get') {
      const products = getProducts()
      const items = products
        .filter((p) => p.images && p.images[0])
        .slice(0, 24)
        .map((p, idx) => ({
          id: p.images[0].id || idx + 1,
          url: p.images[0].src,
          src: p.images[0].src,
          title: p.name,
          alt: p.name,
          mime_type: 'image/jpeg'
        }))
      return respond({
        items,
        total: items.length,
        total_pages: 1,
        page: 1,
        per_page: 24
      })
    }

    if (path === '/admin/media/upload' && method === 'post') {
      return respond({
        id: Math.floor(500 + Math.random() * 500),
        url: '/logo.jpg',
        src: '/logo.jpg',
        title: 'Imagine Încărcată (Demo)',
        alt: 'Imagine Demo'
      })
    }

    return respond({})
  }
}
