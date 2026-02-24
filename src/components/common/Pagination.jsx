const Pagination = ({ page, totalPages, onChange }) => {
  if (totalPages <= 1) return null;

  return (
    <div className="d-flex justify-content-center my-5 gap-3 px-4">

      <button
        className="btn btn-outline-secondary btn-sm"
        disabled={page === 0}
        onClick={() => onChange(page - 1)}
      >
        Trước
      </button>

      <span className="align-self-center">
        Trang {page + 1} / {totalPages}
      </span>

      <button
        className="btn btn-outline-secondary btn-sm"
        disabled={page === totalPages - 1}
        onClick={() => onChange(page + 1)}
      >
        Sau
      </button>
    </div>
  );
};

export default Pagination;
