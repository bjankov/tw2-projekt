import type { ListSort } from '../types/list'

interface SortableHeaderProps {
  field: string
  label: string
  sort: ListSort
  onSort: (field: string) => void
}

const ARIA_SORT = { asc: 'ascending', desc: 'descending' } as const
const ARROWS = { asc: '▲', desc: '▼' } as const

const SortableHeader = ({ field, label, sort, onSort }: SortableHeaderProps) => {
  const direction = sort.sortBy === field ? sort.sortDir : null
  return (
    <th scope="col" aria-sort={direction ? ARIA_SORT[direction] : 'none'}>
      <button
        type="button"
        className="btn btn-link p-0 fw-semibold text-reset text-decoration-none text-nowrap"
        onClick={() => onSort(field)}
      >
        {label}{' '}
        <span aria-hidden="true" className={direction ? '' : 'text-body-tertiary'}>
          {direction ? ARROWS[direction] : '↕'}
        </span>
      </button>
    </th>
  )
}

export default SortableHeader
