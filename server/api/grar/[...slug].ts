import { getGrarId, getGrarIdForVestiging } from '~/server/data/grar-mapping'

export interface GrarResponse {
  grar_id: number
  timestamp: string
}

export default defineEventHandler(
  async (event): Promise<GrarResponse> => {
    const slug = getRouterParam(event, 'slug')

    if (!slug) {
      throw createError({ statusCode: 400, statusMessage: 'Ondernemingsnummer is required' })
    }

    const firstDigit = parseInt(slug.charAt(0), 10)

    // Numbers starting with 2+ are vestigingen (branches)
    const grarId = !isNaN(firstDigit) && firstDigit >= 2
      ? await getGrarIdForVestiging(slug)
      : await getGrarId(slug)

    if (!grarId) {
      throw createError({ statusCode: 404, statusMessage: `No GRAR mapping found for: ${slug}` })
    }

    return {
      grar_id: grarId,
      timestamp: new Date().toISOString().split('T')[0],
    }
  },
)