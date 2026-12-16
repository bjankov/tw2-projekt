import { useParams } from 'react-router'
import type { Id } from '../types/api'
import { parseId } from '../logic/ids'

export const useRouteId = (): Id | null => parseId(useParams().id)
