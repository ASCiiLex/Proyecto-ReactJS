export default function RMPagination({ page, totalPages, setPage }) {
  const prev = () => {
    if (page > 1) setPage(page - 1);
  };

  const next = () => {
    if (page < totalPages) setPage(page + 1);
  };

  if (totalPages <= 1) return null;

  return (
    <div id="rm-pagination">
      <button onClick={prev} disabled={page === 1}>
        Anterior
      </button>
      <span id="rm-page">
        Página {page} de {totalPages}
      </span>
      <button onClick={next} disabled={page === totalPages}>
        Siguiente
      </button>
    </div>
  );
}