
const Pagination = (
  {
    currentPage,
    totalPages,
    hasNestPage,
    hasPreviousPage,
    onPageChange
  }
) => {

  if(totalPages <= 1) return null;
  return (
    <aside className="pagination">
      <button 
        className="btn-pagination"
        disabled = {!hasPreviousPage}
        onClick={()=> onPageChange(currentPage -1)}
        >
          Previous
      </button>


      <span>
        {currentPage}/{totalPages}
      </span>


      <button 
        disabled = {!hasNestPage}
        onClick={()=>onPageChange(currentPage +1 )}
        className="btn-pagination"
        >
          Nest
      </button>
    </aside>
  )
}

export default Pagination