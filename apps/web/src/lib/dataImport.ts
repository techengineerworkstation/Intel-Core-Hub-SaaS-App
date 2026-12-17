import Papa from 'papaparse'
import * as XLSX from 'xlsx'

/**
 * Company-data import: parses uploaded files of every common format into a
 * normalised table, then derives KPI metrics and a time series from it so the
 * dashboard can render charts and reports.
 */

export type DataFormat = 'csv' | 'tsv' | 'xlsx' | 'xls' | 'json'

export interface ParsedTable {
  fileName: string
  format: DataFormat
  columns: string[]
  rows: Record<string, unknown>[]
}

export interface DerivedKpi {
  name: string
  value: number
  unit: string
  category: string
  trend: 'up' | 'down' | 'stable'
}

export interface TimePoint {
  label: string
  [key: string]: string | number
}

export interface ImportResult {
  table: ParsedTable
  kpis: DerivedKpi[]
  timeSeries: TimePoint[]
  dateColumn: string | null
  numericColumns: string[]
}

/** File extensions we accept, mapped to a parser. */
export const ACCEPTED_EXTENSIONS = [
  '.csv',
  '.tsv',
  '.txt',
  '.xlsx',
  '.xls',
  '.xlsm',
  '.json',
] as const

export const ACCEPT_ATTRIBUTE = ACCEPTED_EXTENSIONS.join(',')

export function extensionOf(fileName: string): string {
  const idx = fileName.lastIndexOf('.')
  return idx === -1 ? '' : fileName.slice(idx).toLowerCase()
}

function formatFromName(fileName: string): DataFormat {
  switch (extensionOf(fileName)) {
    case '.tsv':
      return 'tsv'
    case '.xlsx':
    case '.xlsm':
      return 'xlsx'
    case '.xls':
      return 'xls'
    case '.json':
      return 'json'
    default:
      return 'csv'
  }
}

/** Reads a File as text or ArrayBuffer depending on format. */
async function read(file: File): Promise<string | ArrayBuffer> {
  const format = formatFromName(file.name)
  if (format === 'xlsx' || format === 'xls') {
    return file.arrayBuffer()
  }
  return file.text()
}

function normaliseRows(raw: unknown[]): { columns: string[]; rows: Record<string, unknown>[] } {
  const rows: Record<string, unknown>[] = []
  const columnSet = new Set<string>()

  for (const entry of raw) {
    if (entry && typeof entry === 'object' && !Array.isArray(entry)) {
      const record = entry as Record<string, unknown>
      Object.keys(record).forEach((key) => columnSet.add(key))
      rows.push(record)
    }
  }

  return { columns: Array.from(columnSet), rows }
}

/** Parses a file of any supported format into a normalised table. */
export async function parseCompanyFile(file: File): Promise<ParsedTable> {
  const format = formatFromName(file.name)
  const content = await read(file)

  if (format === 'json') {
    const parsed = JSON.parse(content as string)
    const array = Array.isArray(parsed)
      ? parsed
      : Array.isArray(parsed?.data)
        ? parsed.data
        : Array.isArray(parsed?.rows)
          ? parsed.rows
          : [parsed]
    const { columns, rows } = normaliseRows(array)
    if (rows.length === 0) throw new Error('No records found in the JSON file.')
    return { fileName: file.name, format, columns, rows }
  }

  if (format === 'xlsx' || format === 'xls') {
    const workbook = XLSX.read(content as ArrayBuffer, { type: 'array' })
    const sheetName = workbook.SheetNames[0]
    if (!sheetName) throw new Error('The workbook contains no sheets.')
    const sheet = workbook.Sheets[sheetName]
    const raw = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: null })
    const { columns, rows } = normaliseRows(raw)
    if (rows.length === 0) throw new Error('No rows found in the spreadsheet.')
    return { fileName: file.name, format, columns, rows }
  }

  // CSV / TSV / delimited text
  const result = Papa.parse<Record<string, unknown>>(content as string, {
    header: true,
    skipEmptyLines: true,
    delimiter: format === 'tsv' ? '\t' : '',
    dynamicTyping: true,
  })

  if (result.errors.length > 0 && (!result.data || result.data.length === 0)) {
    throw new Error(`Could not parse file: ${result.errors[0].message}`)
  }

  const { columns, rows } = normaliseRows(result.data || [])
  if (rows.length === 0) throw new Error('No rows found in the file.')
  return { fileName: file.name, format, columns, rows }
}

/* -------------------------------------------------------------------------- */
/* KPI derivation                                                             */
/* -------------------------------------------------------------------------- */

const CURRENCY_HINTS = /(revenue|sales|amount|price|income|profit|cost|budget|value|spend|₦|naira)/i
const PERCENT_HINTS = /(rate|ratio|percent|percentage|conversion|margin|growth|score|%\b)/i
const CUSTOMER_HINTS = /(customer|client|user|lead|contact|subscriber|account)/i
const ACTIVITY_HINTS = /(order|transaction|session|visit|click|ticket|task|item|unit)/i

function titleCase(input: string): string {
  return input
    .replace(/[_-]+/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

function toNumber(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) return value
  if (typeof value === 'string') {
    const cleaned = value.replace(/[^0-9.\-]/g, '')
    if (cleaned === '' || cleaned === '-' || cleaned === '.') return null
    const parsed = Number(cleaned)
    return Number.isFinite(parsed) ? parsed : null
  }
  return null
}

function isDateLike(value: unknown): boolean {
  if (value instanceof Date) return !Number.isNaN(value.getTime())
  if (typeof value !== 'string') return false
  const trimmed = value.trim()
  if (!trimmed || trimmed.length < 6) return false
  if (!/^\d{4}-\d{1,2}-\d{1,2}/.test(trimmed)) return false
  return !Number.isNaN(Date.parse(trimmed))
}

function parseDate(value: unknown): Date | null {
  if (value instanceof Date) return value
  if (typeof value === 'string') {
    const d = new Date(value)
    return Number.isNaN(d.getTime()) ? null : d
  }
  return null
}

function unitFor(column: string): string {
  if (PERCENT_HINTS.test(column)) return '%'
  if (CURRENCY_HINTS.test(column)) return 'NGN'
  return 'count'
}

function categoryFor(column: string): string {
  if (CURRENCY_HINTS.test(column)) return 'Finance'
  if (CUSTOMER_HINTS.test(column)) return 'Customers'
  if (PERCENT_HINTS.test(column)) return 'Performance'
  if (ACTIVITY_HINTS.test(column)) return 'Operations'
  return 'General'
}

/**
 * Derives KPI metrics, a time series, and column roles from a parsed table.
 * Numeric columns become KPIs; a date column drives the trend chart.
 */
export function deriveFromTable(table: ParsedTable): ImportResult {
  const { columns, rows } = table

  const dateColumn =
    columns.find((col) => rows.filter((r) => isDateLike(r[col])).length >= Math.min(3, rows.length)) ??
    null

  const numericColumns = columns.filter((col) => {
    if (col === dateColumn) return false
    const values = rows.map((r) => toNumber(r[col])).filter((v): v is number => v !== null)
    return values.length >= Math.max(1, Math.floor(rows.length * 0.5))
  })

  const kpis: DerivedKpi[] = numericColumns.map((col) => {
    const values = rows.map((r) => toNumber(r[col])).filter((v): v is number => v !== null)
    const sum = values.reduce((acc, v) => acc + v, 0)
    const unit = unitFor(col)
    // Rates, scores and percentages are averaged; additive measures are summed.
    const value = unit === '%' || PERCENT_HINTS.test(col) ? sum / values.length : sum

    // Trend = compare the first half of the file against the second half.
    const mid = Math.floor(values.length / 2)
    const first = values.slice(0, mid).reduce((a, v) => a + v, 0) / (mid || 1)
    const second =
      values.slice(mid).reduce((a, v) => a + v, 0) / (values.length - mid || 1)
    const delta = first === 0 ? 0 : (second - first) / Math.abs(first)
    const trend: DerivedKpi['trend'] = delta > 0.02 ? 'up' : delta < -0.02 ? 'down' : 'stable'

    return {
      name: titleCase(col),
      value: Math.round(value * 100) / 100,
      unit,
      category: categoryFor(col),
      trend,
    }
  })

  // Build a time series when a date column is present.
  let timeSeries: TimePoint[] = []
  if (dateColumn) {
    timeSeries = rows
      .map((row) => {
        const date = parseDate(row[dateColumn])
        if (!date) return null
        const point: TimePoint = { label: date.toISOString().slice(0, 10) }
        for (const col of numericColumns) {
          const n = toNumber(row[col])
          if (n !== null) point[col] = n
        }
        return point
      })
      .filter((p): p is TimePoint => p !== null)
      .sort((a, b) => (a.label < b.label ? -1 : a.label > b.label ? 1 : 0))
      // Keep charts readable.
      .slice(-120)
  }

  return { table, kpis, timeSeries, dateColumn, numericColumns }
}

/** Short human label for a data source, e.g. "Q4-Sales.xlsx". */
export function sourceLabel(table: ParsedTable): string {
  return table.fileName.replace(/\.[^.]+$/, '')
}
