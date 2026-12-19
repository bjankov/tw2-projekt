interface PaginationProps {
  page: number
  pages: number
  onPageChange: (page: number) => void
}

interface PageButton {
  symbol: string
  label: string
  target: number
}

const Pagination = ({ page, pages, onPageChange }: PaginationProps) => {
  const backward: PageButton[] = [
    { symbol: '«', label: 'Prva stranica', target: 1 },
    { symbol: '‹', label: 'Prethodna stranica', target: page - 1 },
  ]
  const forward: PageButton[] = [
    { symbol: '›', label: 'Sljedeća stranica', target: page + 1 },
    { symbol: '»', label: 'Zadnja stranica', target: pages },
  ]

  const renderButton = ({ symbol, label, target }: PageButton) => {
    const disabled = target < 1 || target > pages || target === page
    return (
      <li key={label} className={`page-item${disabled ? ' disabled' : ''}`}>
        <button
          type="button"
          className="page-link"
          aria-label={label}
          aria-disabled={disabled}
          onClick={() => {
            if (!disabled) onPageChange(target)
          }}
        >
          <span aria-hidden="true">{symbol}</span>
        </button>
      </li>
    )
  }

  return (
    <nav aria-label="Stranice popisa">
      <ul className="pagination mb-0">
        {backward.map(renderButton)}
        <li className="page-item active" aria-current="page">
          <span className="page-link text-nowrap">
            Stranica {page} od {pages}
          </span>
        </li>
        {forward.map(renderButton)}
      </ul>
    </nav>
  )
}

export default Pagination
