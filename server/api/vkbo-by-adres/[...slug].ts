import { getVkboByGrarId } from '~/server/data/grar-mapping'
import type { VkboReverseEntry } from '~/server/data/grar-mapping'

export interface VkboByAdresResponse {
  entries: VkboReverseEntry[]
}

export default defineEventHandler(
  async (event): Promise<VkboByAdresResponse> => {
    const slug = getRouterParam(event, 'slug')

    if (!slug) {
      throw createError({ statusCode: 400, statusMessage: 'GRAR ID is required' })
    }

    const grarId = parseInt(slug, 10)

    if (isNaN(grarId)) {
      throw createError({ statusCode: 400, statusMessage: 'Invalid GRAR ID' })
    }

    const entries = await getVkboByGrarId(grarId)

    return { entries }
  },
)