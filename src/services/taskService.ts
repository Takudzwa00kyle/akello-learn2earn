export const sourceWorkbookRows = [
  ['SKU', 'Product', 'Qty', 'USD/unit'],
  ['P-001', 'A5 book', '12', '1.50'],
  ['P-002', 'Pen pack', '8', '2.00'],
  ['P-003', 'Pencil set', '15', '0.75'],
  ['P-004', 'Sticky notes', '6', '1.25'],
  ['P-005', 'Eraser pack', '10', '0.50'],
  ['P-006', 'Ruler', '20', '0.80'],
  ['P-007', 'Blue pen', '12', '0.60'],
  ['P-008', 'Red pen', '12', '0.60'],
  ['P-009', 'Exercise book', '18', '2.25'],
  ['P-010', 'Glue stick', '9', '1.10'],
  ['P-011', 'Marker set', '5', '3.50'],
  ['P-012', 'Stapler', '4', '4.25'],
  ['P-013', 'Paper clips', '14', '0.90'],
  ['P-014', 'Highlighter', '8', '1.75'],
  ['P-015', 'File folder', '16', '1.20'],
  ['P-016', 'Calculator', '3', '8.00'],
  ['P-017', 'Notebook', '10', '2.50'],
  ['P-018', 'Scissors', '7', '1.60'],
  ['P-019', 'Correction fluid', '6', '1.35'],
  ['P-020', 'Crayon set', '5', '3.00'],
]

export async function simulateUploadValidation(file: File): Promise<void> {
  if (!file.name.trim() || file.size === 0) throw new Error('Choose a non-empty file before uploading.')
  if (!/\.(xlsx|xls|csv)$/i.test(file.name)) throw new Error('Upload an Excel workbook or CSV file.')
  await new Promise<void>((resolve) => window.setTimeout(resolve, 700))
}

export async function simulatePaymentProcessing(): Promise<void> {
  await new Promise<void>((resolve) => window.setTimeout(resolve, 900))
}

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff
  for (const byte of bytes) {
    crc ^= byte
    for (let bit = 0; bit < 8; bit += 1) {
      crc = (crc >>> 1) ^ ((crc & 1) === 1 ? 0xedb88320 : 0)
    }
  }
  return (crc ^ 0xffffffff) >>> 0
}

function concatenateBytes(chunks: Uint8Array[]): Uint8Array {
  const length = chunks.reduce((total, chunk) => total + chunk.length, 0)
  const result = new Uint8Array(length)
  let offset = 0
  for (const chunk of chunks) {
    result.set(chunk, offset)
    offset += chunk.length
  }
  return result
}

function createWorkbookBlob(): Blob {
  const encoder = new TextEncoder()
  const escapeXml = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  const sheetRows = sourceWorkbookRows.map((row, rowIndex) => {
    const cells = row.map((value, columnIndex) => {
      const column = String.fromCharCode(65 + columnIndex)
      return `<c r="${column}${rowIndex + 1}" t="inlineStr"><is><t>${escapeXml(value)}</t></is></c>`
    }).join('')
    return `<row r="${rowIndex + 1}">${cells}</row>`
  }).join('')
  const files = [
    { name: '[Content_Types].xml', content: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>' },
    { name: '_rels/.rels', content: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>' },
    { name: 'xl/workbook.xml', content: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Product records" sheetId="1" r:id="rId1"/></sheets></workbook>' },
    { name: 'xl/_rels/workbook.xml.rels', content: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>' },
    { name: 'xl/worksheets/sheet1.xml', content: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>${sheetRows}</sheetData></worksheet>` },
  ]

  const localChunks: Uint8Array[] = []
  const centralChunks: Uint8Array[] = []
  let localOffset = 0
  for (const file of files) {
    const name = encoder.encode(file.name)
    const content = encoder.encode(file.content)
    const checksum = crc32(content)
    const localHeader = new Uint8Array(30 + name.length)
    const localView = new DataView(localHeader.buffer)
    localView.setUint32(0, 0x04034b50, true)
    localView.setUint16(4, 20, true)
    localView.setUint16(6, 0x0800, true)
    localView.setUint16(8, 0, true)
    localView.setUint16(10, 0, true)
    localView.setUint16(12, 0x21, true)
    localView.setUint32(14, checksum, true)
    localView.setUint32(18, content.length, true)
    localView.setUint32(22, content.length, true)
    localView.setUint16(26, name.length, true)
    localView.setUint16(28, 0, true)
    localHeader.set(name, 30)
    localChunks.push(localHeader, content)

    const centralHeader = new Uint8Array(46 + name.length)
    const centralView = new DataView(centralHeader.buffer)
    centralView.setUint32(0, 0x02014b50, true)
    centralView.setUint16(4, 20, true)
    centralView.setUint16(6, 20, true)
    centralView.setUint16(8, 0x0800, true)
    centralView.setUint16(10, 0, true)
    centralView.setUint16(12, 0, true)
    centralView.setUint16(14, 0x21, true)
    centralView.setUint32(16, checksum, true)
    centralView.setUint32(20, content.length, true)
    centralView.setUint32(24, content.length, true)
    centralView.setUint16(28, name.length, true)
    centralView.setUint16(30, 0, true)
    centralView.setUint16(32, 0, true)
    centralView.setUint16(34, 0, true)
    centralView.setUint16(36, 0, true)
    centralView.setUint32(38, 0, true)
    centralView.setUint32(42, localOffset, true)
    centralHeader.set(name, 46)
    centralChunks.push(centralHeader)
    localOffset += localHeader.length + content.length
  }

  const centralDirectory = concatenateBytes(centralChunks)
  const endRecord = new Uint8Array(22)
  const endView = new DataView(endRecord.buffer)
  endView.setUint32(0, 0x06054b50, true)
  endView.setUint16(8, files.length, true)
  endView.setUint16(10, files.length, true)
  endView.setUint32(12, centralDirectory.length, true)
  endView.setUint32(16, localOffset, true)
  const archive = concatenateBytes([...localChunks, centralDirectory, endRecord])
  const archiveBuffer = new ArrayBuffer(archive.byteLength)
  new Uint8Array(archiveBuffer).set(archive)
  return new Blob([archiveBuffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  })
}

export function downloadSourceWorkbook(): void {
  const file = createWorkbookBlob()
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = url
  link.download = 'Product records.xlsx'
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function downloadReceipt(reference: string, amountCents: number, balanceCents: number): void {
  const receipt = [
    'AKELLO LEARN2EARN — SIMULATED PAYMENT RECEIPT',
    `Transaction reference: ${reference}`,
    'Payment destination: EcoCash · +263 •• ••• 4821',
    `Payment amount: ${formatUsd(amountCents)} USD`,
    `Updated available balance: ${formatUsd(balanceCents)} USD`,
    'Completion status: Completed',
    'This is a demo transaction. No real payment was made.',
  ].join('\r\n')
  const file = new Blob([receipt], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = url
  link.download = `${reference}-receipt.txt`
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
import { formatUsd } from '../utils/currency'
