/* Sample data for the admin panel. Replace with real data from an API. */

import faqra from '../assets/images/project-1.jpg'
import batroun from '../assets/images/project-2.jpg'
import bekaa from '../assets/images/process.jpg'
import ehden from '../assets/images/hero.jpg'
import broummana from '../assets/images/cta.jpg'
import achrafieh from '../assets/images/service-homes.jpg'
import jounieh from '../assets/images/about.jpg'

export { default as ADMIN_AVATAR } from '../assets/images/author-1.jpg'

/* Every build runs through these phases. from/to: months after the start date.
   work: share of the whole job. cost: share of the build budget. */
const PHASES = [
  { key: 'design', name: 'Design & permits', from: 0, to: 2, work: 8, cost: 0.07 },
  { key: 'foundations', name: 'Foundations', from: 2, to: 4, work: 14, cost: 0.15 },
  { key: 'structure', name: 'Structure', from: 4, to: 8, work: 26, cost: 0.28 },
  { key: 'roofing', name: 'Roofing', from: 8, to: 9, work: 10, cost: 0.1 },
  { key: 'services', name: 'Electrical & plumbing', from: 9, to: 11, work: 14, cost: 0.14 },
  { key: 'finishes', name: 'Interior finishes', from: 11, to: 14, work: 24, cost: 0.24 },
  { key: 'handover', name: 'Handover', from: 14, to: 15, work: 4, cost: 0.02 },
]

/* A document appears once its phase has started. */
const DOCUMENTS = [
  { name: 'Signed contract', type: 'Contract', phase: 0, size: '1.2 MB' },
  { name: 'Architectural drawings', type: 'Drawing', phase: 0, size: '18.4 MB' },
  { name: 'Building permit', type: 'Permit', phase: 1, size: '860 KB' },
  { name: 'Foundation inspection report', type: 'Report', phase: 1, size: '2.1 MB' },
  { name: 'Structural drawings', type: 'Drawing', phase: 2, size: '12.7 MB' },
  { name: 'Concrete and steel invoice', type: 'Invoice', phase: 2, size: '320 KB' },
  { name: 'Roof warranty', type: 'Warranty', phase: 3, size: '540 KB' },
  { name: 'Electrical and plumbing plan', type: 'Drawing', phase: 4, size: '9.3 MB' },
  { name: 'Finishes selection', type: 'Specification', phase: 5, size: '6.8 MB' },
  { name: 'Handover certificate', type: 'Certificate', phase: 6, size: '410 KB' },
]

/* The client pays in four parts, each when a phase is finished (-1: at signing). */
const PAYMENTS = [
  { name: 'Deposit', share: 0.2, after: -1, when: 'On signing' },
  { name: 'Second payment', share: 0.3, after: 1, when: 'After foundations' },
  { name: 'Third payment', share: 0.3, after: 3, when: 'After roofing' },
  { name: 'Final payment', share: 0.2, after: 6, when: 'After handover' },
]

/* price and budget are in rupees. done: % finished per phase. drift: actual cost against plan (1.05 = 5% over). */
const RECORDS = [
  { id: 'ehden', name: 'Ehden House', place: 'Cedar Road, Ehden', image: ehden, type: 'New build', area: 420, manager: 'Karim Haddad', start: '2026-01', price: 98000000, budget: 78000000, done: [100, 100, 100, 100, 100, 20, 0], drift: [1, 0.97, 1.04, 1, 0.98, 1, 1] },
  { id: 'achrafieh', name: 'Achrafieh Townhouse', place: 'Sursock Street, Beirut', image: achrafieh, type: 'Renovation', area: 260, manager: 'Nabil Saab', start: '2025-12', price: 46000000, budget: 37000000, done: [100, 100, 100, 100, 100, 35, 0], drift: [1, 1.06, 1, 0.95, 1.03, 1, 1] },
  { id: 'batroun', name: 'Batroun Bay Home', place: 'Coast Road, Batroun', image: batroun, type: 'New build', area: 510, manager: 'Karim Haddad', start: '2026-04', price: 120000000, budget: 96000000, done: [100, 100, 100, 55, 0, 0, 0], drift: [1, 1.02, 0.97, 1, 1, 1, 1] },
  { id: 'jounieh', name: 'Jounieh Terrace', place: 'Bay Road, Jounieh', image: jounieh, type: 'New build', area: 480, manager: 'Daniel Khoury', start: '2026-06', price: 109000000, budget: 87000000, behind: true, done: [100, 100, 50, 0, 0, 0, 0], drift: [1, 1.08, 1.05, 1, 1, 1, 1] },
  { id: 'bekaa', name: 'Bekaa House', place: 'Vineyard Lane, Zahle', image: bekaa, type: 'New build', area: 350, manager: 'Nabil Saab', start: '2026-09', price: 66000000, budget: 53000000, done: [100, 85, 0, 0, 0, 0, 0], drift: [0.96, 1, 1, 1, 1, 1, 1] },
  { id: 'broummana', name: 'Broummana Villa', place: 'Pine Hill, Broummana', image: broummana, type: 'New build', area: 440, manager: 'Daniel Khoury', start: '2026-11', price: 89000000, budget: 71000000, done: [70, 0, 0, 0, 0, 0, 0], drift: [1, 1, 1, 1, 1, 1, 1] },
  { id: 'faqra', name: 'Faqra Residence', place: 'Faqra, Keserwan', image: faqra, type: 'New build', area: 390, manager: 'Karim Haddad', start: '2025-09', price: 82000000, budget: 65000000, done: [100, 100, 100, 100, 100, 100, 100], drift: [1, 1, 0.98, 1.02, 1, 0.97, 1] },
]

const monthFormat = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' })

/** 'Mar 2026' for the month that is `offset` months after a 'YYYY-MM' start. */
function monthAfter(start, offset) {
  const [year, month] = start.split('-').map(Number)
  return monthFormat.format(Date.UTC(year, month - 1 + offset))
}

const phaseStatus = (done) => (done === 100 ? 'Done' : done > 0 ? 'In progress' : 'Not started')
const roundTo = (value, step) => Math.round(value / step) * step
const sum = (rows, key) => rows.reduce((total, row) => total + row[key], 0)

/** Works out everything the pages show, so totals always agree with the details. */
function buildProject({ done, drift, start, behind, ...record }) {
  const phases = PHASES.map((phase, i) => {
    const budget = roundTo(record.budget * phase.cost, 1000)
    return {
      id: phase.key,
      name: phase.name,
      work: phase.work,
      from: monthAfter(start, phase.from),
      to: monthAfter(start, phase.to - 1),
      done: done[i],
      status: phaseStatus(done[i]),
      budget,
      spent: roundTo((budget * drift[i] * done[i]) / 100, 1000),
    }
  })

  const progress = Math.round(phases.reduce((total, p) => total + (p.work * p.done) / 100, 0))
  const current = phases.find((phase) => phase.done < 100)
  const nextPayment = PAYMENTS.findIndex(({ after }) => after >= 0 && done[after] < 100)

  const payments = PAYMENTS.map(({ name, share, when }, i) => ({
    id: name,
    name,
    when,
    amount: record.price * share,
    status: nextPayment === -1 || i < nextPayment ? 'Paid' : i === nextPayment ? 'Next' : 'Upcoming',
  }))

  return {
    ...record,
    phases,
    progress,
    stage: current?.name ?? 'Handed over',
    group: !current ? 'completed' : done[1] > 0 ? 'ongoing' : 'planning',
    status: !current ? 'Completed' : behind ? 'Behind schedule' : 'On track',
    started: monthAfter(start, 0),
    handover: monthAfter(start, 14),
    budget: sum(phases, 'budget'),
    spent: sum(phases, 'spent'),
    documents: DOCUMENTS.filter(({ phase }) => phase === 0 || done[phase] > 0)
      .map((doc) => ({ ...doc, id: doc.name, added: monthAfter(start, PHASES[doc.phase].from) }))
      .reverse(),
    payments,
    paid: sum(payments.filter(({ status }) => status === 'Paid'), 'amount'),
  }
}

export const PROJECTS = RECORDS.map(buildProject)

export const PROJECT_GROUPS = [
  { key: 'ongoing', label: 'Ongoing' },
  { key: 'planning', label: 'Planning' },
  { key: 'completed', label: 'Completed' },
]

export const CLIENTS = [
  { id: 1, name: 'Sofia Gemayel', email: 'sofia@example.com', phone: '+961 3 000 008', projects: [], status: 'New enquiry', added: 'Dec 22, 2026' },
  { id: 2, name: 'James Nassar', email: 'james@example.com', phone: '+961 3 000 005', projects: ['Broummana Villa'], status: 'In design', added: 'Nov 3, 2026' },
  { id: 3, name: 'Tony Maalouf', email: 'tony@example.com', phone: '+961 3 000 007', projects: ['Bekaa House'], status: 'In build', added: 'Sep 1, 2026' },
  { id: 4, name: 'Rana Chahine', email: 'rana@example.com', phone: '+961 3 000 006', projects: ['Jounieh Terrace'], status: 'In build', added: 'Jun 2, 2026' },
  { id: 5, name: 'Elena Rizk', email: 'elena@example.com', phone: '+961 3 000 004', projects: ['Batroun Bay Home'], status: 'In build', added: 'Apr 6, 2026' },
  { id: 6, name: 'Walid Mansour', email: 'walid@example.com', phone: '+961 3 000 003', projects: ['Achrafieh Townhouse'], status: 'In build', added: 'Dec 4, 2025' },
  { id: 7, name: 'Nour Aoun', email: 'nour@example.com', phone: '+961 3 000 002', projects: ['Ehden House', 'Faqra Residence'], status: 'In build', added: 'Sep 2, 2025' },
].map((client) => ({ ...client, project: client.projects.join(', ') || 'Not started' }))

export const MANAGERS = {
  'Karim Haddad': { email: 'karim@example.com', phone: '+961 1 000 001' },
  'Daniel Khoury': { email: 'daniel@example.com', phone: '+961 1 000 002' },
  'Nabil Saab': { email: 'nabil@example.com', phone: '+961 1 000 003' },
}

export const CONTRACTORS = [
  { id: 1, name: 'Tripoli Joinery', trade: 'Carpentry', contact: 'Omar Sleiman', project: 'Ehden House', status: 'On site' },
  { id: 2, name: 'Cedar Stoneworks', trade: 'Stone & tiling', contact: 'Hadi Farah', project: 'Ehden House', status: 'Scheduled' },
  { id: 3, name: 'Metn Interiors', trade: 'Interior finishes', contact: 'Fadi Karam', project: 'Achrafieh Townhouse', status: 'On site' },
  { id: 4, name: 'Skyline Roofing', trade: 'Roofing', contact: 'Lara Saade', project: 'Batroun Bay Home', status: 'On site' },
  { id: 5, name: 'Coastline Electric', trade: 'Electrical', contact: 'Rita Azar', project: 'Batroun Bay Home', status: 'Scheduled' },
  { id: 6, name: 'Keserwan Steel', trade: 'Structure', contact: 'Jad Moussa', project: 'Jounieh Terrace', status: 'On site' },
  { id: 7, name: 'Bekaa Concrete', trade: 'Foundations', contact: 'Samir Hajj', project: 'Bekaa House', status: 'On site' },
]

export const SCHEDULE = [
  { id: 1, date: 'Jan 4, 2027', time: '08:00', type: 'Concrete pour', person: 'Samir Hajj', project: 'Bekaa House' },
  { id: 2, date: 'Jan 4, 2027', time: '14:30', type: 'Client walkthrough', person: 'Nour Aoun', project: 'Ehden House' },
  { id: 3, date: 'Jan 5, 2027', time: '11:00', type: 'Roof inspection', person: 'Lara Saade', project: 'Batroun Bay Home' },
  { id: 4, date: 'Jan 6, 2027', time: '09:30', type: 'Design meeting', person: 'James Nassar', project: 'Broummana Villa' },
  { id: 5, date: 'Jan 7, 2027', time: '10:00', type: 'Steel delivery', person: 'Jad Moussa', project: 'Jounieh Terrace' },
  { id: 6, date: 'Jan 8, 2027', time: '12:00', type: 'Finishes review', person: 'Walid Mansour', project: 'Achrafieh Townhouse' },
  { id: 7, date: 'Jan 11, 2027', time: '09:00', type: 'Tile delivery', person: 'Hadi Farah', project: 'Ehden House' },
]

/* Indian rupees with Indian grouping: ₹9,80,00,000 in tables, ₹9.8 Cr in headlines */
const rupees = { style: 'currency', currency: 'INR' }
const money = new Intl.NumberFormat('en-IN', { ...rupees, maximumFractionDigits: 0 })
const moneyShort = new Intl.NumberFormat('en-IN', { ...rupees, notation: 'compact', maximumFractionDigits: 2 })

export const formatMoney = (value) => money.format(value)
/** '₹9.8 Cr' or '₹34.79 L'; amounts under one lakh are written in full. */
export const formatMoneyShort = (value) =>
  value < 100000 ? formatMoney(value) : moneyShort.format(value).replace(/(Cr|L)$/, ' $1')
