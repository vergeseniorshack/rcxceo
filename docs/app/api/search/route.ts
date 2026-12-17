// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { source } from '../../../lib/source'
import { createFromSource } from 'fumadocs-core/search/server'

export const revalidate = false
export const { staticGET: GET } = createFromSource(source)
