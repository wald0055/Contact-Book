import { reactive } from 'vue'

const STORAGE_KEY = 'folio_contacts_v1'

const seedContacts = [
  { id: '1', firstName: 'Eleanor', lastName: 'Ashworth', email: 'e.ashworth@email.com', phone: '+1 (613) 555-0121', company: 'Ashworth & Partners', notes: 'Met at design conference 2023.' },
  { id: '2', firstName: 'Marcus', lastName: 'Bellini', email: 'marcus@bellinidesign.co', phone: '+1 (613) 555-0187', company: 'Bellini Design Co.', notes: 'Freelance illustrator.' },
  { id: '3', firstName: 'Sasha', lastName: 'Chen', email: 'sasha.chen@outlook.com', phone: '+1 (613) 555-0134', company: 'Vertex Labs', notes: '' },
  { id: '4', firstName: 'David', lastName: 'Fontaine', email: 'd.fontaine@fontaineco.com', phone: '+1 (416) 555-0156', company: 'Fontaine & Co.', notes: 'Referred by Marcus.' },
  { id: '5', firstName: 'Ingrid', lastName: 'Halvorsen', email: 'ingrid.h@northdesign.no', phone: '+47 22 555 0143', company: 'North Design Studio', notes: 'Based in Oslo, great collaborator.' },
]

function loadContacts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  localStorage.setItem(STORAGE_KEY, JSON.stringify(seedContacts))
  return [...seedContacts]
}

function saveContacts(contacts) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts))
}

export const store = reactive({
  contacts: loadContacts(),
  getAll() {
    return [...this.contacts].sort((a, b) =>
      a.lastName.localeCompare(b.lastName) || a.firstName.localeCompare(b.firstName)
    )
  },
  getById(id) {
    return this.contacts.find(c => c.id === id) || null
  },
  add(contact) {
    const newContact = { ...contact, id: Date.now().toString() }
    this.contacts.push(newContact)
    saveContacts(this.contacts)
    return newContact
  },
  update(id, data) {
    const idx = this.contacts.findIndex(c => c.id === id)
    if (idx !== -1) {
      this.contacts[idx] = { ...this.contacts[idx], ...data }
      saveContacts(this.contacts)
      return this.contacts[idx]
    }
    return null
  },
  delete(id) {
    this.contacts = this.contacts.filter(c => c.id !== id)
    saveContacts(this.contacts)
  }
})

export const COLORS = ['#C4501A', '#2E7D52', '#1A6E9E', '#7B3FA8', '#B5870E', '#A63250']

export function avatarColor(c) {
  return COLORS[(c.firstName.charCodeAt(0) + c.lastName.charCodeAt(0)) % COLORS.length]
}

export function initials(c) {
  return (c.firstName[0] || '') + (c.lastName[0] || '')
}
