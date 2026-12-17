import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  CloudArrowUpIcon,
  DocumentChartBarIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
} from '@heroicons/react/24/outline'
import { clsx } from 'clsx'
import { Card } from './ui/Card'
import { Button } from './ui/Button'
import { Badge } from './ui/Badge'
import { useAppStore } from '../store/useAppStore'
import { supabase } from '../lib/supabase'
import {
  parseCompanyFile,
  deriveFromTable,
  sourceLabel,
  ACCEPT_ATTRIBUTE,
  type ImportResult,
} from '../lib/dataImport'

interface DataUploadProps {
  /** Called after a successful import so the dashboard can refetch. */
  onImported?: () => void
}

const FORMAT_LABELS: Record<string, string> = {
  csv: 'CSV',
  tsv: 'TSV',
  xlsx: 'Excel (.xlsx)',
  xls: 'Excel (.xls)',
  json: 'JSON',
}

export const DataUpload = ({ onImported }: DataUploadProps) => {
  const { user } = useAppStore()
  const inputRef = useRef<HTMLInputElement>(null)

  const [dragging, setDragging] = useState(false)
  const [parsing, setParsing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<ImportResult | null>(null)

  const reset = () => {
    setResult(null)
    setError('')
    setParsing(false)
    setSaving(false)
    if (inputRef.current) inputRef.current.value = ''
  }

  const handleFile = async (file: File) => {
    setError('')
    setResult(null)
    setParsing(true)
    try {
      const table = await parseCompanyFile(file)
      setResult(deriveFromTable(table))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not read that file.')
    } finally {
      setParsing(false)
    }
  }

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault()
    setDragging(false)
    const file = event.dataTransfer.files?.[0]
    if (file) void handleFile(file)
  }

  const handleImport = async () => {
    if (!result || !user) return
    setSaving(true)
    setError('')
    try {
      const { table, kpis, timeSeries, dateColumn, numericColumns } = result

      // 1. Record the uploaded file as a connected data source.
      const { error: sourceError } = await supabase.from('data_sources').insert({
        user_id: user.id,
        name: sourceLabel(table),
        type: table.format === 'xlsx' || table.format === 'xls' ? 'spreadsheet' : 'file',
        connection_config: {
          format: table.format,
          originalName: table.fileName,
          columns: table.columns,
          rowCount: table.rows.length,
          dateColumn,
          numericColumns,
          timeSeries,
          importedAt: new Date().toISOString(),
        },
        status: 'connected',
        last_synced_at: new Date().toISOString(),
      } as never)
      if (sourceError) throw sourceError

      // 2. Persist the derived KPI metrics so charts and reports can read them.
      if (kpis.length > 0) {
        const { error: kpiError } = await supabase.from('kpi_metrics').insert(
          kpis.map((kpi) => ({
            user_id: user.id,
            name: kpi.name,
            value: kpi.value,
            unit: kpi.unit,
            category: kpi.category,
            trend: kpi.trend,
          })) as never,
        )
        if (kpiError) throw kpiError
      }

      onImported?.()
      // Leave the success state visible; caller refetches underneath us.
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to import your data.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-metallic-900 flex items-center gap-2">
          <CloudArrowUpIcon className="w-5 h-5 text-primary-500" />
          Upload Company Data
        </h3>
        {result && (
          <Badge variant="info" size="sm">
            {FORMAT_LABELS[result.table.format] || result.table.format.toUpperCase()}
          </Badge>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!result ? (
          <motion.div
            key="dropzone"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <label
              onDragOver={(e) => {
                e.preventDefault()
                setDragging(true)
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              className={clsx(
                'flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center cursor-pointer transition-colors',
                dragging
                  ? 'border-primary-400 bg-primary-50'
                  : 'border-metallic-200 bg-metallic-50 hover:border-primary-300 hover:bg-primary-50/50',
              )}
            >
              <input
                ref={inputRef}
                type="file"
                accept={ACCEPT_ATTRIBUTE}
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) void handleFile(file)
                }}
              />
              <DocumentChartBarIcon
                className={clsx(
                  'w-12 h-12 mb-3',
                  dragging ? 'text-primary-500' : 'text-metallic-400',
                )}
              />
              <p className="font-medium text-metallic-900">
                {parsing ? 'Reading your file…' : 'Drop your company data here'}
              </p>
              <p className="text-sm text-metallic-500 mt-1">
                or <span className="text-primary-600 font-medium">browse your files</span>
              </p>
              <p className="text-xs text-metallic-400 mt-3">
                Supports CSV, TSV, Excel (.xlsx, .xls), and JSON
              </p>
            </label>
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            {/* File summary */}
            <div className="flex items-start gap-3 p-3 rounded-xl bg-metallic-50 border border-metallic-100">
              <DocumentChartBarIcon className="w-8 h-8 text-primary-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-metallic-900 truncate">{result.table.fileName}</p>
                <p className="text-sm text-metallic-500">
                  {result.table.rows.length.toLocaleString()} rows ·{' '}
                  {result.table.columns.length} columns
                  {result.dateColumn && ` · date column: ${result.dateColumn}`}
                </p>
              </div>
              <button
                onClick={reset}
                className="text-sm text-metallic-400 hover:text-metallic-600 flex-shrink-0"
              >
                Change
              </button>
            </div>

            {/* Derived KPIs */}
            {result.kpis.length > 0 ? (
              <div>
                <p className="text-sm font-medium text-metallic-700 mb-2">
                  KPIs detected ({result.kpis.length})
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-40 overflow-y-auto pr-1">
                  {result.kpis.map((kpi) => (
                    <div
                      key={kpi.name}
                      className="text-xs p-2 rounded-lg bg-white border border-metallic-100"
                    >
                      <p className="font-medium text-metallic-800 truncate">{kpi.name}</p>
                      <p className="text-metallic-500 mt-0.5">
                        {kpi.unit === 'NGN' ? '₦' : ''}
                        {kpi.value.toLocaleString()}
                        {kpi.unit === '%' ? '%' : ''}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-2 p-3 rounded-lg bg-warning-50 border border-warning-200">
                <ExclamationTriangleIcon className="w-5 h-5 text-warning-600 flex-shrink-0" />
                <p className="text-sm text-warning-800">
                  No numeric columns were found, so no KPIs could be derived. Try a file with
                  measurable figures such as revenue, orders, or customer counts.
                </p>
              </div>
            )}

            {error && (
              <div className="flex items-start gap-2 p-3 rounded-lg bg-error-50 border border-error-200">
                <ExclamationTriangleIcon className="w-5 h-5 text-error-600 flex-shrink-0" />
                <p className="text-sm text-error-800">{error}</p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={() => void handleImport()}
                isLoading={saving}
                disabled={saving || result.kpis.length === 0}
                leftIcon={<CheckCircleIcon className="w-4 h-4" />}
                className="flex-1"
              >
                {saving ? 'Importing…' : 'Import & Generate Report'}
              </Button>
              <Button variant="secondary" onClick={reset} disabled={saving}>
                Cancel
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  )
}

export default DataUpload
