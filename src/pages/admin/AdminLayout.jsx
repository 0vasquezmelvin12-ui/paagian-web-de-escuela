import './admin.css'

export default function AdminLayout({ children }) {
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">Admin</div>
        <nav>
          <button type="button">Dashboard</button>
          <button type="button">Usuarios</button>
          <button type="button">Galería</button>
          <button type="button">Noticias</button>
          <button type="button">Reseñas</button>
        </nav>
      </aside>
      <main className="admin-main">{children}</main>
    </div>
  )
}
