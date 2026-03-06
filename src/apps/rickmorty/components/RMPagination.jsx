export default function RMPagination({ page, totalPages, setPage }) {
  return (
    <div id="rm-pagination" className="rm-pagination">
      <button disabled={page <= 1} onClick={() => setPage(page - 1)}>
        Anterior
      </button>

      <span>Página {page} de {totalPages}</span>

      <button disabled={page >= totalPages} onClick={() => setPage(page + 1)}>
        Siguiente
      </button>
    </div>
  );
}