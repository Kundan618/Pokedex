import React from 'react'
import './pagination.css'
const Pagination = ({ page, setPage, total, limit }) => {
  return (
    <div className='page-control'>
      <button
        disabled={page === 0}
        onClick={() => setPage(page - 1)}
      >
        Prev</button>
      <button
        disabled={(page + 1) * limit >= total}
        onClick={() => setPage(page + 1)}
      >Next</button>
    </div>
  )
}

export default Pagination
