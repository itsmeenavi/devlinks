import { Hono } from 'hono'

type Bindings = {
  FIRESTORE_API_KEY: string
  FIRESTORE_PROJECT_ID: string
}

const app = new Hono<{ Bindings: Bindings }>()

// CORS middleware
app.use('*', async (c, next) => {
  c.header('Access-Control-Allow-Origin', '*')
  c.header('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS')
  c.header('Access-Control-Allow-Headers', 'Content-Type')

  if (c.req.method === 'OPTIONS') {
    return c.text('', 200)
  }

  await next()
})

// Firestore REST API helper
class FirestoreService {
  constructor(
    private apiKey: string,
    private projectId: string
  ) {}

  private get baseUrl() {
    return `https://firestore.googleapis.com/v1/projects/${this.projectId}/databases/(default)/documents`
  }

  private get authHeader() {
    return { 'Authorization': `Bearer ${this.apiKey}` }
  }

  async getDocuments(collection: string) {
    const response = await fetch(`${this.baseUrl}/${collection}`, {
      headers: this.authHeader
    })

    if (!response.ok) {
      throw new Error(`Firestore API error: ${response.status}`)
    }

    const data = await response.json()
    return data.documents || []
  }

  async createDocument(collection: string, data: any) {
    const documentData = {
      fields: Object.fromEntries(
        Object.entries(data).map(([key, value]) => [
          key,
          typeof value === 'string' ? { stringValue: value } : { stringValue: String(value) }
        ])
      )
    }

    const response = await fetch(`${this.baseUrl}/${collection}`, {
      method: 'POST',
      headers: {
        ...this.authHeader,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(documentData)
    })

    if (!response.ok) {
      throw new Error(`Firestore API error: ${response.status}`)
    }

    return response.json()
  }

  async deleteDocument(collection: string, documentId: string) {
    const response = await fetch(`${this.baseUrl}/${collection}/${documentId}`, {
      method: 'DELETE',
      headers: this.authHeader
    })

    if (!response.ok) {
      throw new Error(`Firestore API error: ${response.status}`)
    }

    return { success: true }
  }
}

// Initialize Firestore service
function getFirestoreService(c: any) {
  const apiKey = c.env.FIRESTORE_API_KEY
  const projectId = c.env.FIRESTORE_PROJECT_ID

  if (!apiKey || !projectId) {
    throw new Error('Firestore configuration missing')
  }

  return new FirestoreService(apiKey, projectId)
}

// API Routes
app.get('/links', async (c) => {
  try {
    const firestore = getFirestoreService(c)
    const documents = await firestore.getDocuments('links')

    const links = documents.map((doc: any) => ({
      id: doc.name.split('/').pop(),
      title: doc.fields.title?.stringValue || '',
      url: doc.fields.url?.stringValue || '',
      createdAt: doc.fields.createdAt?.stringValue || new Date().toISOString()
    }))

    return c.json(links)
  } catch (error) {
    console.error('Error fetching links:', error)
    return c.json({ error: 'Failed to fetch links' }, 500)
  }
})

app.post('/links', async (c) => {
  try {
    const body = await c.req.json()
    const { title, url } = body

    if (!title || !url) {
      return c.json({ error: 'Title and URL are required' }, 400)
    }

    const firestore = getFirestoreService(c)
    const linkData = {
      title,
      url,
      createdAt: new Date().toISOString()
    }

    const result = await firestore.createDocument('links', linkData)

    // Extract document ID from the response
    const documentId = result.name.split('/').pop()

    return c.json({
      id: documentId,
      ...linkData
    })
  } catch (error) {
    console.error('Error creating link:', error)
    return c.json({ error: 'Failed to create link' }, 500)
  }
})

app.delete('/links/:id', async (c) => {
  try {
    const id = c.req.param('id')

    const firestore = getFirestoreService(c)
    await firestore.deleteDocument('links', id)

    return c.json({ success: true })
  } catch (error) {
    console.error('Error deleting link:', error)
    return c.json({ error: 'Failed to delete link' }, 500)
  }
})

export default app
