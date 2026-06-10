import { useEffect, useMemo, useState } from 'react'
import './App.css'
import AdminDashboard from './pages/admin/AdminDashboard'
import StudentDashboard from './pages/student/StudentDashboard'
import TeacherDashboard from './pages/teacher/TeacherDashboard'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'
const SESSION_STORAGE_KEY = 'drhga-session'

const fallbackGallery = [
  { id: 'f1', title: 'Alumnos de escuela', description: 'Participacion estudiantil.', image_url: '/img/alumnos.jpeg', sort_order: 1 },
  { id: 'f2', title: 'Dia del arbol', description: 'Jornada ambiental.', image_url: '/img/arbol.jpeg', sort_order: 2 },
  { id: 'f3', title: 'Cancha deportiva', description: 'Espacio deportivo.', image_url: '/img/cancha.jpeg', sort_order: 3 },
]

const fallbackEvents = [
  {
    id: 'e1',
    title: 'Inauguracion del nuevo laboratorio',
    news: 'Nuevo laboratorio escolar',
    description: 'Se inauguro oficialmente el nuevo laboratorio de computacion.',
    event_date: '2024-05-15',
    event_time: '09:00',
    image_url: '/img/DrH.png',
    location: 'Centro Escolar Dr. Hermogenes Alvarado',
    map_iframe: '',
  },
]

const copy = {
  es: {
    nav: {
      inicio: 'Inicio',
      nosotros: 'Nosotros',
      servicios: 'Servicios',
      galeria: 'Galeria',
      noticias: 'Noticias',
      contacto: 'Contacto',
      ingresar: 'Ingresar',
      salir: 'Salir',
      dashboard: 'Dashboard',
    },
    home: {
      eyebrow: 'Formacion academica con valores',
      title: 'Centro Escolar Dr. Hermogenes Alvarado',
      text: 'Institucion educativa publica comprometida con la formacion academica, moral y social de sus estudiantes.',
      ctaInfo: 'Solicitar informacion',
      ctaSchool: 'Conocer la escuela',
      commitment: 'Nuestro compromiso',
      commitmentTitle: 'Una comunidad educativa cercana, ordenada y enfocada en el aprendizaje',
      commitmentText: 'Trabajamos para que la escuela sea un espacio donde el aprendizaje y la convivencia formen estudiantes responsables.',
      statsTitle: 'Numeros que hablan de nuestro compromiso',
    },
    pages: {
      aboutTitle: 'Acerca de Nosotros',
      aboutIntro: 'Formacion integral de estudiantes desde kinder hasta noveno grado.',
      servicesTitle: 'Nuestros Servicios',
      servicesIntro: 'Profesionalismo docente para brindar la mejor educacion.',
      galleryTitle: 'Galeria',
      galleryIntro: 'Imagenes administrables desde el panel de administracion.',
      newsTitle: 'Noticias y Eventos',
      newsIntro: 'Eventos guardados en PostgreSQL y editables desde administracion.',
      contactTitle: 'Contacto',
      contactIntro: 'Completa el formulario para comunicarte con nosotros.',
    },
    forms: {
      name: 'Nombre completo',
      email: 'Correo electronico',
      phone: 'Telefono',
      subject: 'Asunto',
      category: 'Categoria',
      message: 'Mensaje',
      send: 'Enviar mensaje',
      save: 'Guardar',
      update: 'Actualizar',
      cancel: 'Cancelar',
      delete: 'Eliminar',
      title: 'Titulo',
      description: 'Descripcion',
      image: 'URL de imagen',
      order: 'Orden',
      date: 'Fecha',
      time: 'Hora',
      news: 'Noticia',
      location: 'Ubicacion',
      iframe: 'Iframe del mapa',
    },
    dashboard: {
      admin: 'Dashboard administrador',
      user: 'Dashboard usuario',
      student: 'Dashboard estudiante',
      teacher: 'Dashboard docente',
      active: 'Sesion activa',
      messages: 'Mensajes',
      gallery: 'Galeria',
      events: 'Noticias y eventos',
      profile: 'Perfil',
      userTab: 'Usuario',
      studentTab: 'Estudiante',
      teacherTab: 'Docente',
      role: 'Rol',
      noMessages: 'No hay mensajes registrados.',
      adminHelp: 'Desde aqui puedes editar imagenes de galeria y noticias/eventos.',
      userHelp: 'Area de usuario para ver avisos y enviar mensajes.',
      studentHelp: 'Espacio para avisos, mensajes y seguimiento del estudiante.',
      teacherHelp: 'Espacio para avisos docentes y gestion academica futura.',
      adminGalleryTitle: 'Editar imagenes de galeria',
      adminEventsTitle: 'Editar noticias y eventos',
      adminReviewsTitle: 'Gestionar reseñas',
      reviews: 'Reseñas',
      noReviews: 'No hay reseñas registradas.',
      editGalleryItem: 'Editar imagen',
      addGalleryItem: 'Agregar imagen',
      editEvent: 'Editar evento',
      addEvent: 'Agregar evento',
      noGalleryItems: 'No hay imagenes de galeria.',
      noEvents: 'No hay eventos registrados.',
      adminMessagesTitle: 'Mensajes de contacto',
      userMessagesTitle: 'Historial de mensajes',
    },
    login: {
      title: 'Acceso al sistema',
      text: 'Ingresa como administrador, usuario, estudiante o docente.',
      password: 'Contrasena',
      submit: 'Iniciar sesion',
    },
  },
  en: {
    nav: {
      inicio: 'Home',
      nosotros: 'About',
      servicios: 'Services',
      galeria: 'Gallery',
      noticias: 'News',
      contacto: 'Contact',
      ingresar: 'Sign in',
      salir: 'Logout',
      dashboard: 'Dashboard',
    },
    home: {
      eyebrow: 'Academic education with values',
      title: 'Dr. Hermogenes Alvarado School Center',
      text: 'Public educational institution committed to academic, moral and social development.',
      ctaInfo: 'Request information',
      ctaSchool: 'Learn about the school',
      commitment: 'Our commitment',
      commitmentTitle: 'A close, organized educational community focused on learning',
      commitmentText: 'We work so school becomes a place where learning and coexistence build responsible students.',
      statsTitle: 'Numbers that speak about our commitment',
    },
    pages: {
      aboutTitle: 'About Us',
      aboutIntro: 'Comprehensive education from kindergarten through ninth grade.',
      servicesTitle: 'Our Services',
      servicesIntro: 'Professional teaching to provide better education.',
      galleryTitle: 'Gallery',
      galleryIntro: 'Images managed from the administration panel.',
      newsTitle: 'News and Events',
      newsIntro: 'Events stored in PostgreSQL and editable from administration.',
      contactTitle: 'Contact',
      contactIntro: 'Complete the form to contact us.',
    },
    forms: {
      name: 'Full name',
      email: 'Email',
      phone: 'Phone',
      subject: 'Subject',
      category: 'Category',
      message: 'Message',
      send: 'Send message',
      save: 'Save',
      update: 'Update',
      cancel: 'Cancel',
      delete: 'Delete',
      title: 'Title',
      description: 'Description',
      image: 'Image URL',
      order: 'Order',
      date: 'Date',
      time: 'Time',
      news: 'News',
      location: 'Location',
      iframe: 'Map iframe',
    },
    dashboard: {
      admin: 'Administrator dashboard',
      user: 'User dashboard',
      student: 'Student dashboard',
      teacher: 'Teacher dashboard',
      active: 'Active session',
      messages: 'Messages',
      gallery: 'Gallery',
      events: 'News and events',
      profile: 'Profile',
      userTab: 'User',
      studentTab: 'Student',
      teacherTab: 'Teacher',
      role: 'Role',
      noMessages: 'No messages registered.',
      adminHelp: 'From here you can edit gallery images and news/events.',
      userHelp: 'User space to see notices and send messages.',
      studentHelp: 'Area for student notices, messages and tracking.',
      teacherHelp: 'Area for teacher notices and future academic management.',
      adminGalleryTitle: 'Edit gallery images',
      adminEventsTitle: 'Edit news and events',
      editGalleryItem: 'Edit image',
      addGalleryItem: 'Add image',
      editEvent: 'Edit event',
      addEvent: 'Add event',
      noGalleryItems: 'No gallery images available.',
      noEvents: 'No events registered.',
      adminMessagesTitle: 'Contact messages',
      userMessagesTitle: 'Message history',
    },
    login: {
      title: 'System access',
      text: 'Sign in as administrator, user, student or teacher.',
      password: 'Password',
      submit: 'Sign in',
    },
  },
}

const stats = [
  ['500+', 'Estudiantes'],
  ['30+', 'Docentes capacitados'],
  ['15', 'Anios de trayectoria'],
  ['98%', 'Satisfaccion de padres'],
]

const services = [
  ['Educacion academica', 'Programas educativos rigurosos para kinder a noveno grado.'],
  ['Actividades deportivas', 'Deporte y educacion fisica para trabajo en equipo.'],
  ['Artes y cultura', 'Musica, arte y participacion civica.'],
  ['Consejeria estudiantil', 'Orientacion para estudiantes y familias.'],
]

const demoReviews = [
  { name: 'Maria Garcia', role: 'Madre de familia', rating: 5, comment: 'Excelente institucion. Mi hijo ha mejorado academica y socialmente.' },
  { name: 'Juan Rodriguez', role: 'Padre de familia', rating: 5, comment: 'La disciplina es firme pero justa, y el ambiente es sano.' },
]

function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('drhga-lang') || 'es')
  const [page, setPage] = useState('inicio')
  const [menuOpen, setMenuOpen] = useState(false)
  const [session, setSession] = useState(() => {
    const saved = localStorage.getItem(SESSION_STORAGE_KEY)
    return saved ? JSON.parse(saved) : null
  })
  const [dashboardTab, setDashboardTab] = useState('profile')
  const [messages, setMessages] = useState([])
  const [reviews, setReviews] = useState([])
  const [gallery, setGallery] = useState(fallbackGallery)
  const [events, setEvents] = useState(fallbackEvents)
  const [notice, setNotice] = useState('')

  const t = copy[lang]
  const pages = useMemo(() => [
    { id: 'inicio', label: t.nav.inicio },
    { id: 'nosotros', label: t.nav.nosotros },
    { id: 'servicios', label: t.nav.servicios },
    { id: 'galeria', label: t.nav.galeria },
    { id: 'noticias', label: t.nav.noticias },
    { id: 'contacto', label: t.nav.contacto },
  ], [t])

  function changeLang(nextLang) {
    setLang(nextLang)
    localStorage.setItem('drhga-lang', nextLang)
  }

  async function loadPublicData() {
    const [reviewsResult, galleryResult, eventsResult] = await Promise.allSettled([
      fetch(`${API_URL}/api/reviews`).then((res) => res.ok ? res.json() : []),
      fetch(`${API_URL}/api/gallery`).then((res) => res.ok ? res.json() : fallbackGallery),
      fetch(`${API_URL}/api/events`).then((res) => res.ok ? res.json() : fallbackEvents),
    ])
    if (reviewsResult.status === 'fulfilled') setReviews(reviewsResult.value)
    if (galleryResult.status === 'fulfilled') setGallery(galleryResult.value)
    if (eventsResult.status === 'fulfilled') setEvents(eventsResult.value)
  }

  useEffect(() => {
    loadPublicData()
  }, [])

  useEffect(() => {
    async function restoreSession() {
      try {
        const data = await request('/api/me')
        if (data?.user) {
          setSession({ user: data.user })
          localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify({ user: data.user }))
          setDashboardTab(defaultTabForRole(data.user.role))
        }
      } catch {
        localStorage.removeItem(SESSION_STORAGE_KEY)
      }
    }

    restoreSession()
  }, [])

  useEffect(() => {
    if (!session) return
    const endpoint = session.user.role === 'admin' ? '/api/messages' : '/api/me/messages'
    fetch(`${API_URL}${endpoint}`, { credentials: 'include' })
      .then((res) => res.ok ? res.json() : [])
      .then(setMessages)
      .catch(() => setMessages([]))
  }, [session])

  function goTo(nextPage) {
    setPage(nextPage)
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function request(path, options = {}) {
    const res = await fetch(`${API_URL}${path}`, {
      credentials: 'include',
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
    })
    if (!res.ok) {
      const text = await res.text()
      let message = text || 'Request failed'
      try {
        const json = JSON.parse(text)
        message = json.error || json.message || message
      } catch {
        // keep raw text when JSON parse fails
      }
      throw new Error(message)
    }
    return res.json()
  }

  async function handleContact(event) {
    event.preventDefault()
    const payload = Object.fromEntries(new FormData(event.currentTarget).entries())
    try {
      await request('/api/messages', { method: 'POST', body: JSON.stringify(payload) })
      event.currentTarget.reset()
      setNotice(lang === 'es' ? 'Mensaje enviado correctamente.' : 'Message sent successfully.')
    } catch {
      setNotice(lang === 'es' ? 'No se pudo conectar con el API.' : 'Could not connect to the API.')
    }
  }

  async function handleReview(event) {
    event.preventDefault()
    const payload = Object.fromEntries(new FormData(event.currentTarget).entries())
    payload.rating = Number(payload.rating)
    try {
      const created = await request('/api/reviews', { method: 'POST', body: JSON.stringify(payload) })
      setReviews((current) => [created, ...current])
      event.currentTarget.reset()
      setNotice(lang === 'es' ? 'Reseña enviada.' : 'Review submitted.')
    } catch {
      setNotice(lang === 'es' ? 'No se pudo enviar la reseña.' : 'Could not submit review.')
    }
  }

  async function handleLogin(event) {
    event.preventDefault()
    const payload = Object.fromEntries(new FormData(event.currentTarget).entries())
    try {
      const data = await request('/api/auth/login', { method: 'POST', body: JSON.stringify(payload) })
      setSession({ user: data.user })
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify({ user: data.user }))
      setDashboardTab(defaultTabForRole(data.user.role))
      try {
        const target = `/${data.user.role}`
        window.location.replace(target)
        return
      } catch (e) {
        setPage('dashboard')
      }
      setNotice(`${t.dashboard.active}: ${data.user.name}`)
    } catch (error) {
      const message = error?.message || ''
      if (message.includes('401') || message.toLowerCase().includes('credenciales') || message.toLowerCase().includes('invalid')) {
        setNotice(lang === 'es' ? 'Usuario o contrasena incorrectos.' : 'Invalid credentials.')
      } else {
        setNotice(lang === 'es' ? 'No se pudo conectar con el API. Verifica el puerto y la URL.' : 'Could not connect to the API. Check port and URL.')
      }
    }
  }

  function clearSessionAndRedirectHome() {
    try { localStorage.removeItem(SESSION_STORAGE_KEY) } catch (e) {}
    setSession(null)
    setMessages([])
    // use replace to avoid back navigation to protected pages
    try { window.location.replace('/') } catch (e) {}
  }

  async function logout() {
    try {
      await request('/api/auth/logout', { method: 'POST' })
    } catch {
      // ignore logout errors, still clear local UI state
    }
    try { localStorage.removeItem(SESSION_STORAGE_KEY) } catch (e) {}
    setSession(null)
    setMessages([])
    setPage('inicio')
  }

  async function deleteMessage(id) {
    await request(`/api/messages/${id}`, { method: 'DELETE' })
    setMessages((current) => current.filter((message) => message.id !== id))
  }

  async function saveGalleryItem(payload, id) {
    const saved = await request(id ? `/api/gallery/${id}` : '/api/gallery', {
      method: id ? 'PUT' : 'POST',
      body: JSON.stringify(payload),
    })
    setGallery((current) => id ? current.map((item) => item.id === id ? saved : item) : [...current, saved])
    setNotice(lang === 'es' ? 'Galeria actualizada.' : 'Gallery updated.')
  }

  async function deleteGalleryItem(id) {
    await request(`/api/gallery/${id}`, { method: 'DELETE' })
    setGallery((current) => current.filter((item) => item.id !== id))
  }

  async function saveEvent(payload, id) {
    const saved = await request(id ? `/api/events/${id}` : '/api/events', {
      method: id ? 'PUT' : 'POST',
      body: JSON.stringify(payload),
    })
    setEvents((current) => id ? current.map((item) => item.id === id ? saved : item) : [saved, ...current])
    setNotice(lang === 'es' ? 'Evento actualizado.' : 'Event updated.')
  }

  async function deleteEvent(id) {
    await request(`/api/events/${id}`, { method: 'DELETE' })
    setEvents((current) => current.filter((item) => item.id !== id))
  }

  async function deleteReview(id) {
    await request(`/api/reviews/${id}`, { method: 'DELETE' })
    setReviews((current) => current.filter((review) => review.id !== id))
    setNotice(lang === 'es' ? 'Reseña eliminada.' : 'Review deleted.')
  }

  function RoleShell() {
    const path = window.location.pathname || '/'
    const [state, setState] = useState({ loading: false, ok: null, user: null })

    function parseTokenPayload(token) {
      try {
        const parts = String(token).split('.')
        if (parts.length < 2) return null
        const payload = parts[1]
        // base64url -> base64
        const b64 = payload.replace(/-/g, '+').replace(/_/g, '/') + '=='.slice(0, (4 - (payload.length % 4)) % 4)
        const json = JSON.parse(atob(b64))
        return json
      } catch (e) {
        return null
      }
    }

    useEffect(() => {
      let mounted = true
      const controller = new AbortController()
      async function validate() {
        if (!path.startsWith('/admin') && !path.startsWith('/student') && !path.startsWith('/teacher')) return
        setState({ loading: true, ok: null, user: null })
        try {
          const res = await fetch(`${API_URL}/api/me`, { credentials: 'include', signal: controller.signal })
          if (!mounted) return
          if (!res.ok) {
            if (res.status === 401) {
              clearSessionAndRedirectHome()
              return
            }
            setState({ loading: false, ok: false, user: null })
            return
          }
          const data = await res.json()
          setState({ loading: false, ok: true, user: data.user })
        } catch (e) {
          if (!mounted) return
          setState({ loading: false, ok: false, user: null })
        }
      }
      validate()
      return () => { mounted = false; controller.abort() }
    }, [path])

    if (!path.startsWith('/admin') && !path.startsWith('/student') && !path.startsWith('/teacher')) return null

    if (state.loading) return <div style={{ padding: 24 }}>Validando sesión...</div>
    if (!state.ok) return (
      <div style={{ padding: 24 }}>
        <h2>No autorizado</h2>
        <p>Inicia sesión en la página principal para acceder.</p>
      </div>
    )

    if (path.startsWith('/admin')) {
      if (state.user.role !== 'admin') return (
        <div style={{ padding: 24 }}>
          <h2>No autorizado</h2>
          <p>Solo administradores pueden acceder.</p>
        </div>
      )
      return <AdminDashboard />
    }
    if (path.startsWith('/student')) {
      if (state.user.role !== 'student') return (
        <div style={{ padding: 24 }}>
          <h2>No autorizado</h2>
          <p>Solo estudiantes pueden acceder.</p>
        </div>
      )
      return <StudentDashboard />
    }
    if (path.startsWith('/teacher')) {
      if (state.user.role !== 'teacher') return (
        <div style={{ padding: 24 }}>
          <h2>No autorizado</h2>
          <p>Solo docentes pueden acceder.</p>
        </div>
      )
      return <TeacherDashboard />
    }
    return null
  }

  const rolePage = RoleShell()
  if (rolePage) return rolePage

  return (
    <div className="app-shell">
      <Header
        t={t}
        pages={pages}
        page={page}
        session={session}
        lang={lang}
        changeLang={changeLang}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        goTo={goTo}
        logout={logout}
      />

      {notice && (
        <button className="notice" type="button" onClick={() => setNotice('')}>
          {notice}
        </button>
      )}

      <main>
        {page === 'inicio' && <Home t={t} goTo={goTo} />}
        {page === 'nosotros' && <About t={t} reviews={reviews} onReview={handleReview} />}
        {page === 'servicios' && <Services t={t} goTo={goTo} />}
        {page === 'galeria' && <Gallery t={t} gallery={gallery} goTo={goTo} />}
        {page === 'noticias' && <News t={t} events={events} goTo={goTo} />}
        {page === 'contacto' && <Contact t={t} onSubmit={handleContact} />}
        {page === 'login' && <Login t={t} onSubmit={handleLogin} />}
        {page === 'dashboard' && (
          <Dashboard
            t={t}
            session={session}
            messages={messages}
            reviews={reviews}
            gallery={gallery}
            events={events}
            tab={dashboardTab}
            setTab={setDashboardTab}
            goTo={goTo}
            onDeleteMessage={deleteMessage}
            onSaveGallery={saveGalleryItem}
            onDeleteGallery={deleteGalleryItem}
            onSaveEvent={saveEvent}
            onDeleteEvent={deleteEvent}
          />
        )}
      </main>

      <Footer t={t} pages={pages} goTo={goTo} />
      <FloatingButtons />
    </div>
  )
}

function Header({ t, pages, page, session, lang, changeLang, menuOpen, setMenuOpen, goTo, logout }) {
  return (
    <header className="site-header">
      <div className="header-main">
        <button className="brand" type="button" onClick={() => goTo('inicio')}>
          <img src="/img/logo.jpeg" alt="Logo del Centro Escolar Dr. Hermogenes Alvarado" />
          <span>
            <strong>Centro Escolar Dr. Hermogenes Alvarado</strong>
            <small>{t.home.text}</small>
          </span>
        </button>

        <div className="header-actions">
          <div className="language-switcher" aria-label="Idioma">
            <button className={lang === 'es' ? 'active' : ''} type="button" onClick={() => changeLang('es')}>ES</button>
            <button className={lang === 'en' ? 'active' : ''} type="button" onClick={() => changeLang('en')}>EN</button>
          </div>
          {session ? (
            <>
              <button className="ghost" type="button" onClick={() => goTo('dashboard')}>{t.nav.dashboard}</button>
              <button className="ghost" type="button" onClick={logout}>{t.nav.salir}</button>
            </>
          ) : (
            <button className="ghost" type="button" onClick={() => goTo('login')}>{t.nav.ingresar}</button>
          )}
          <button className="nav-toggle" type="button" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <nav className={menuOpen ? 'nav-primary open' : 'nav-primary'}>
        {pages.map((item) => (
          <button key={item.id} className={page === item.id ? 'active' : ''} type="button" onClick={() => goTo(item.id)}>
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  )
}

function Home({ t, goTo }) {
  return (
    <>
      <section className="home-hero">
        <div>
          <p className="eyebrow">{t.home.eyebrow}</p>
          <h1>{t.home.title}</h1>
          <p>{t.home.text}</p>
          <div className="hero-actions">
            <button className="btn primary" type="button" onClick={() => goTo('contacto')}>{t.home.ctaInfo}</button>
            <button className="btn light" type="button" onClick={() => goTo('nosotros')}>{t.home.ctaSchool}</button>
          </div>
        </div>
        <div className="hero-media">
          <img src="/img/hermogenes.jpeg" alt="Fachada del Centro Escolar" />
        </div>
      </section>

      <section className="hero-info">
        <span>Avenida El Progreso No. 2, Barrio San Juan, Santiago Nonualco</span>
        <span>+503 2330-4037</span>
        <span>escuela.342@clases.edu.sv</span>
      </section>

      <section className="section intro">
        <p className="eyebrow">{t.home.commitment}</p>
        <h2>{t.home.commitmentTitle}</h2>
        <p>{t.home.commitmentText}</p>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">DRHGA</p>
          <h2>{t.home.statsTitle}</h2>
        </div>
        <div className="stats-grid">
          {stats.map(([number, label]) => (
            <article className="stat-card" key={label}>
              <strong>{number}</strong>
              <span>{label}</span>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

function About({ t, reviews, onReview }) {
  const allReviews = [...reviews, ...demoReviews]
  return (
    <Page title={t.pages.aboutTitle} intro={t.pages.aboutIntro}>
      <div className="content-grid">
        <article>
          <h3>Nuestra historia</h3>
          <p>Fundada con el proposito de ofrecer educacion de calidad, la escuela mantiene su compromiso con la excelencia academica.</p>
          <img className="wide-image" src="/img/DrH.png" alt="Imagen historica de la escuela" />
        </article>
        <article>
          <h3>Nuestro equipo</h3>
          <p>Contamos con profesionales capacitados y comprometidos con la ensenanza de calidad.</p>
          <h3>Infraestructura</h3>
          <p>Instalaciones pensadas para facilitar el aprendizaje integral.</p>
        </article>
      </div>
      <section className="subsection">
        <div className="section-heading">
          <p className="eyebrow">Resenas</p>
          <h2>Lo que dicen padres y estudiantes</h2>
        </div>
        <div className="reviews-grid">
          {allReviews.map((review, index) => (
            <article className="review-card" key={`${review.name}-${index}`}>
              <div className="stars">{'*'.repeat(review.rating)}{'-'.repeat(5 - review.rating)}</div>
              <p>{review.comment}</p>
              <strong>{review.name}</strong>
              <small>{review.role}</small>
            </article>
          ))}
        </div>
        <form className="panel-form" onSubmit={onReview}>
          <h3>Comparte tu experiencia</h3>
          <input name="name" placeholder={t.forms.name} required />
          <input name="email" type="email" placeholder={t.forms.email} required />
          <select name="role" defaultValue="Padre de familia" required>
            <option>Padre de familia</option>
            <option>Estudiante</option>
            <option>Docente</option>
          </select>
          <select name="rating" defaultValue="5" required>
            <option value="5">5 estrellas</option>
            <option value="4">4 estrellas</option>
            <option value="3">3 estrellas</option>
          </select>
          <textarea name="comment" placeholder="Tu resena" required />
          <button className="btn primary" type="submit">{t.forms.save}</button>
        </form>
      </section>
    </Page>
  )
}

function Services({ t, goTo }) {
  return (
    <Page title={t.pages.servicesTitle} intro={t.pages.servicesIntro}>
      <div className="card-grid">
        {services.map(([title, text]) => (
          <article className="card" key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <button className="btn primary" type="button" onClick={() => goTo('contacto')}>{t.nav.contacto}</button>
    </Page>
  )
}

function Gallery({ t, gallery, goTo }) {
  return (
    <Page title={t.pages.galleryTitle} intro={t.pages.galleryIntro}>
      <div className="gallery-grid">
        {gallery.map((item) => (
          <figure className="gallery-card" key={item.id}>
            <img src={item.image_url} alt={item.title} />
            <figcaption>
              <strong>{item.title}</strong>
              {item.description && <span>{item.description}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
      <button className="btn primary" type="button" onClick={() => goTo('contacto')}>{t.home.ctaInfo}</button>
    </Page>
  )
}

function News({ t, events, goTo }) {
  return (
    <Page title={t.pages.newsTitle} intro={t.pages.newsIntro}>
      <div className="card-grid">
        {events.map((event) => (
          <article className="card news-card" key={event.id}>
            {event.image_url && <img className="card-thumb" src={event.image_url} alt={event.title} />}
            <small>{formatEventDate(event)}</small>
            <h3>{event.title}</h3>
            <strong>{event.news}</strong>
            <p>{event.description}</p>
            {event.location && <small>{event.location}</small>}
            <MapFrame iframe={event.map_iframe} title={event.title} />
          </article>
        ))}
      </div>
      <button className="btn primary" type="button" onClick={() => goTo('contacto')}>{t.nav.contacto}</button>
    </Page>
  )
}

function Contact({ t, onSubmit }) {
  return (
    <Page title={t.pages.contactTitle} intro={t.pages.contactIntro}>
      <div className="contact-layout">
        <form className="panel-form" onSubmit={onSubmit}>
          <input name="name" placeholder={t.forms.name} required />
          <input name="email" type="email" placeholder={t.forms.email} required />
          <input name="phone" placeholder={t.forms.phone} maxLength="8" />
          <input name="subject" placeholder={t.forms.subject} required />
          <select name="category" defaultValue="inquiry">
            <option value="admissions">Admisiones</option>
            <option value="inquiry">Consulta general</option>
            <option value="complaint">Queja</option>
            <option value="other">Otro</option>
          </select>
          <textarea name="message" placeholder={t.forms.message} required />
          <button className="btn primary" type="submit">{t.forms.send}</button>
        </form>
        <aside className="contact-card">
          <h3>Informacion de contacto</h3>
          <p><strong>Ubicacion:</strong> Avenida El Progreso No. 2, Barrio San Juan, Santiago Nonualco.</p>
          <p><strong>Telefono:</strong> +503 2330-4037</p>
          <p><strong>Correo:</strong> escuela.342@clases.edu.sv</p>
          <p><strong>Horario:</strong> Lunes a viernes: 7:00 AM - 4:00 PM</p>
        </aside>
      </div>
    </Page>
  )
}

function Login({ t, onSubmit }) {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <section className="login-page">
      <form className="login-card" onSubmit={onSubmit}>
        <h1>{t.login.title}</h1>
        <p>{t.login.text}</p>
        <input name="email" type="email" autoComplete="username" placeholder={t.forms.email} required />
        <div className="password-field">
          <input
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            placeholder={t.login.password}
            required
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword((current) => !current)}
          >
            {showPassword ? 'Ocultar' : 'Ver'}
          </button>
        </div>
        <button className="btn primary" type="submit">{t.login.submit}</button>
        <small>Admin: admin@drhga.edu.sv / admin123</small>
        <small>User: user@drhga.edu.sv / usuario123</small>
        <small>Estudiante: estudiante@drhga.edu.sv / estudiante123</small>
        <small>Docente: docente@drhga.edu.sv / docente123</small>
      </form>
    </section>
  )
}

function Dashboard(props) {
  const { t, session, tab, setTab } = props
  if (!session) return <Login t={t} onSubmit={() => {}} />

  const role = session.user.role
  const tabs = tabsForRole(role, t)

  return (
    <Page title={dashboardTitle(role, t)} intro={`${t.dashboard.active}: ${session.user.name}`}>
      <div className="dashboard-tabs">
        {tabs.map((item) => (
          <button key={item.id} className={tab === item.id ? 'active' : ''} type="button" onClick={() => setTab(item.id)}>
            {item.label}
          </button>
        ))}
      </div>

      <div className="dashboard-grid">
        <article className="metric">
          <strong>{props.messages.length}</strong>
          <span>{t.dashboard.messages}</span>
        </article>
        <article className="metric">
          <strong>{props.gallery.length}</strong>
          <span>{t.dashboard.gallery}</span>
        </article>
        <article className="metric">
          <strong>{role}</strong>
          <span>{t.dashboard.role}</span>
        </article>
      </div>

      {tab === 'profile' && <ProfilePanel t={t} session={session} />}
      {tab === 'messages' && <MessagesPanel {...props} />}
      {tab === 'gallery' && role === 'admin' && <GalleryAdmin {...props} />}
      {tab === 'events' && role === 'admin' && <EventsAdmin {...props} />}
      {tab === 'reviews' && role === 'admin' && <ReviewsAdmin {...props} />}
      {tab === 'user' && role === 'user' && <UserPanel t={t} goTo={props.goTo} />}
      {tab === 'student' && role === 'student' && <StudentPanel t={t} goTo={props.goTo} />}
      {tab === 'teacher' && role === 'teacher' && <TeacherPanel t={t} events={props.events} />}
    </Page>
  )
}

function ProfilePanel({ t, session }) {
  return (
    <section className="subsection">
      <article className="contact-card">
        <h2>{t.dashboard.profile}</h2>
        <p><strong>{t.forms.name}:</strong> {session.user.name}</p>
        <p><strong>{t.forms.email}:</strong> {session.user.email}</p>
        <p><strong>{t.dashboard.role}:</strong> {session.user.role}</p>
      </article>
    </section>
  )
}

function MessagesPanel({ t, messages, session, goTo, onDeleteMessage }) {
  const isAdmin = session.user.role === 'admin'
  return (
    <section className="subsection">
      <div className="section-heading row">
        <div>
          <p className="eyebrow">{t.dashboard.messages}</p>
          <h2>{isAdmin ? t.dashboard.adminMessagesTitle : t.dashboard.userMessagesTitle}</h2>
        </div>
        {!isAdmin && <button className="btn secondary" type="button" onClick={() => goTo('contacto')}>{t.forms.send}</button>}
      </div>
      <div className="message-list">
        {messages.length === 0 && <p>{t.dashboard.noMessages}</p>}
        {messages.map((message) => (
          <article className="message-card" key={message.id}>
            <div>
              <strong>{message.name}</strong>
              <small>{message.email} {message.phone ? `- ${message.phone}` : ''}</small>
            </div>
            <h3>{message.subject}</h3>
            <p>{message.message}</p>
            <small>{message.category} - {new Date(message.created_at).toLocaleString()}</small>
            {isAdmin && <button className="danger" type="button" onClick={() => onDeleteMessage(message.id)}>{t.forms.delete}</button>}
          </article>
        ))}
      </div>
    </section>
  )
}

function GalleryAdmin({ t, gallery, onSaveGallery, onDeleteGallery }) {
  const [editing, setEditing] = useState(null)
  return (
    <section className="subsection">
      <div className="section-heading">
        <p className="eyebrow">{t.dashboard.gallery}</p>
        <h2>{t.dashboard.adminGalleryTitle}</h2>
      </div>
      <GalleryForm t={t} editing={editing} onCancel={() => setEditing(null)} onSave={async (payload) => {
        await onSaveGallery(payload, editing?.id)
        setEditing(null)
      }} />
      <div className="admin-list">
        {gallery.length === 0 ? (
          <p>{t.dashboard.noGalleryItems}</p>
        ) : gallery.map((item) => (
          <article className="message-card admin-item" key={item.id}>
            <img src={item.image_url} alt={item.title} />
            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <small>{item.image_url}</small>
            </div>
            <button className="btn secondary" type="button" onClick={() => setEditing(item)}>{t.forms.update}</button>
            <button className="danger" type="button" onClick={() => onDeleteGallery(item.id)}>{t.forms.delete}</button>
          </article>
        ))}
      </div>
    </section>
  )
}

function GalleryForm({ t, editing, onCancel, onSave }) {
  return (
    <form className="panel-form" key={editing?.id || 'new-gallery'} onSubmit={(event) => {
      event.preventDefault()
      onSave(Object.fromEntries(new FormData(event.currentTarget).entries()))
      event.currentTarget.reset()
    }}>
      <h3>{editing ? 'Editar imagen' : 'Agregar imagen'}</h3>
      <input name="title" defaultValue={editing?.title || ''} placeholder={t.forms.title} required />
      <textarea name="description" defaultValue={editing?.description || ''} placeholder={t.forms.description} />
      <input name="image_url" defaultValue={editing?.image_url || ''} placeholder="/img/alumnos.jpeg o https://..." required />
      <input name="sort_order" type="number" defaultValue={editing?.sort_order || 0} placeholder={t.forms.order} />
      <div className="form-actions">
        <button className="btn primary" type="submit">{editing ? t.forms.update : t.forms.save}</button>
        {editing && <button className="btn secondary" type="button" onClick={onCancel}>{t.forms.cancel}</button>}
      </div>
    </form>
  )
}

function EventsAdmin({ t, events, onSaveEvent, onDeleteEvent }) {
  const [editing, setEditing] = useState(null)
  return (
    <section className="subsection">
      <div className="section-heading">
        <p className="eyebrow">{t.dashboard.events}</p>
        <h2>{t.dashboard.adminEventsTitle}</h2>
      </div>
      <EventForm t={t} editing={editing} onCancel={() => setEditing(null)} onSave={async (payload) => {
        await onSaveEvent(payload, editing?.id)
        setEditing(null)
      }} />
      <div className="admin-list">
        {events.length === 0 ? (
          <p>{t.dashboard.noEvents}</p>
        ) : events.map((event) => (
          <article className="message-card admin-item" key={event.id}>
            {event.image_url && <img src={event.image_url} alt={event.title} />}
            <div>
              <small>{formatEventDate(event)}</small>
              <h3>{event.title}</h3>
              <strong>{event.news}</strong>
              <p>{event.description}</p>
              <small>{event.location}</small>
            </div>
            <button className="btn secondary" type="button" onClick={() => setEditing(event)}>{t.forms.update}</button>
            <button className="danger" type="button" onClick={() => onDeleteEvent(event.id)}>{t.forms.delete}</button>
          </article>
        ))}
      </div>
    </section>
  )
}

function ReviewsAdmin({ t, reviews, onDeleteReview }) {
  return (
    <section className="subsection">
      <div className="section-heading">
        <p className="eyebrow">{t.dashboard.reviews}</p>
        <h2>{t.dashboard.adminReviewsTitle}</h2>
      </div>
      <div className="message-list">
        {reviews.length === 0 ? (
          <p>{t.dashboard.noReviews}</p>
        ) : reviews.map((review) => (
          <article className="message-card" key={review.id}>
            <div>
              <strong>{review.name}</strong>
              <small>{review.role}</small>
            </div>
            <div className="review-content">
              <div className="stars">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</div>
              <p>{review.comment}</p>
              <small>{new Date(review.created_at).toLocaleString()}</small>
            </div>
            <button className="danger" type="button" onClick={() => onDeleteReview(review.id)}>{t.forms.delete}</button>
          </article>
        ))}
      </div>
    </section>
  )
}

function EventForm({ t, editing, onCancel, onSave }) {
  return (
    <form className="panel-form event-form" key={editing?.id || 'new-event'} onSubmit={(event) => {
      event.preventDefault()
      onSave(Object.fromEntries(new FormData(event.currentTarget).entries()))
      event.currentTarget.reset()
    }}>
      <h3>{editing ? 'Editar evento' : 'Agregar evento'}</h3>
      <input name="title" defaultValue={editing?.title || ''} placeholder={t.forms.title} required />
      <input name="news" defaultValue={editing?.news || ''} placeholder={t.forms.news} required />
      <textarea name="description" defaultValue={editing?.description || ''} placeholder={t.forms.description} required />
      <input name="event_date" type="date" defaultValue={dateInputValue(editing?.event_date)} />
      <input name="event_time" type="time" defaultValue={timeInputValue(editing?.event_time)} />
      <input name="image_url" defaultValue={editing?.image_url || ''} placeholder={t.forms.image} />
      <input name="location" defaultValue={editing?.location || ''} placeholder={t.forms.location} />
      <textarea name="map_iframe" defaultValue={editing?.map_iframe || ''} placeholder={t.forms.iframe} />
      <div className="form-actions">
        <button className="btn primary" type="submit">{editing ? t.forms.update : t.forms.save}</button>
        {editing && <button className="btn secondary" type="button" onClick={onCancel}>{t.forms.cancel}</button>}
      </div>
    </form>
  )
}

function UserPanel({ t, goTo }) {
  return (
    <section className="subsection">
      <article className="contact-card">
        <h2>{t.dashboard.userTab}</h2>
        <p>{t.dashboard.userHelp}</p>
        <button className="btn primary" type="button" onClick={() => goTo('contacto')}>{t.forms.send}</button>
      </article>
      <div className="content-grid" style={{ marginTop: '1rem' }}>
        <article className="card">
          <h3>{t.dashboard.messages}</h3>
          <p>{t.dashboard.userHelp}</p>
        </article>
        <article className="card">
          <h3>{t.dashboard.events}</h3>
          <p>{t.dashboard.userHelp}</p>
        </article>
      </div>
    </section>
  )
}

function StudentPanel({ t, goTo }) {
  return (
    <section className="subsection">
      <article className="contact-card">
        <h2>{t.dashboard.studentTab}</h2>
        <p>{t.dashboard.studentHelp}</p>
        <button className="btn primary" type="button" onClick={() => goTo('contacto')}>{t.forms.send}</button>
      </article>
    </section>
  )
}

function TeacherPanel({ t, events }) {
  return (
    <section className="subsection">
      <article className="contact-card">
        <h2>{t.dashboard.teacherTab}</h2>
        <p>{t.dashboard.teacherHelp}</p>
      </article>
      <div className="card-grid">
        {events.slice(0, 3).map((event) => (
          <article className="card" key={event.id}>
            <small>{formatEventDate(event)}</small>
            <h3>{event.title}</h3>
            <p>{event.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Page({ title, intro, children }) {
  return (
    <section className="page">
      <div className="banner">
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>
      <div className="section">{children}</div>
    </section>
  )
}

function Footer({ t, pages, goTo }) {
  return (
    <footer className="footer-main">
      <div>
        <h4>Centro Escolar</h4>
        <p>Dr. Hermogenes Alvarado, dedicado a la formacion integral de estudiantes.</p>
      </div>
      <div>
        <h4>{t.nav.dashboard}</h4>
        {pages.slice(0, 5).map((item) => (
          <button key={item.id} type="button" onClick={() => goTo(item.id)}>{item.label}</button>
        ))}
      </div>
      <div>
        <h4>Contacto</h4>
        <p>+503 2330-4037<br />escuela.342@clases.edu.sv<br />Lunes a viernes: 7:00 AM - 4:00 PM</p>
      </div>
      <p className="copyright">2026 Centro Escolar Dr. Hermogenes Alvarado. Todos los derechos reservados.</p>
    </footer>
  )
}

function FloatingButtons() {
  return (
    <div className="floating-actions" aria-label="Redes sociales">
      <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
        <img src="/img/Logo_de_Facebook.png" alt="" />
      </a>
      <a href="https://wa.me/50323304037" target="_blank" rel="noreferrer" aria-label="WhatsApp">
        <img src="/img/WhatsAp.png" alt="" />
      </a>
    </div>
  )
}

function MapFrame({ iframe, title }) {
  const src = extractIframeSrc(iframe)
  if (!src) return null
  return <iframe className="map-frame" src={src} title={`Mapa ${title}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
}

function extractIframeSrc(iframe = '') {
  const match = String(iframe).match(/src=["']([^"']+)["']/i)
  if (match?.[1]) return match[1]
  if (String(iframe).startsWith('https://')) return iframe
  return ''
}

function dashboardTitle(role, t) {
  if (role === 'admin') return t.dashboard.admin
  if (role === 'student') return t.dashboard.student
  if (role === 'teacher') return t.dashboard.teacher
  return t.dashboard.user
}

function tabsForRole(role, t) {
  if (role === 'admin') {
    return [
      { id: 'profile', label: t.dashboard.profile },
      { id: 'messages', label: t.dashboard.messages },
      { id: 'gallery', label: t.dashboard.gallery },
      { id: 'events', label: t.dashboard.events },
      { id: 'reviews', label: t.dashboard.reviews },
    ]
  }
  if (role === 'student') {
    return [
      { id: 'profile', label: t.dashboard.profile },
      { id: 'messages', label: t.dashboard.messages },
      { id: 'student', label: t.dashboard.studentTab },
    ]
  }
  if (role === 'teacher') {
    return [
      { id: 'profile', label: t.dashboard.profile },
      { id: 'messages', label: t.dashboard.messages },
      { id: 'teacher', label: t.dashboard.teacherTab },
    ]
  }
  if (role === 'user') {
    return [
      { id: 'profile', label: t.dashboard.profile },
      { id: 'messages', label: t.dashboard.messages },
      { id: 'user', label: t.dashboard.userTab },
    ]
  }
  return [
    { id: 'profile', label: t.dashboard.profile },
    { id: 'messages', label: t.dashboard.messages },
  ]
}

function defaultTabForRole(role) {
  if (role === 'student') return 'student'
  if (role === 'teacher') return 'teacher'
  if (role === 'user') return 'user'
  return 'profile'
}

function formatEventDate(event) {
  const date = event.event_date ? new Date(event.event_date).toLocaleDateString() : 'Sin fecha'
  const time = event.event_time ? String(event.event_time).slice(0, 5) : ''
  return time ? `${date} - ${time}` : date
}

function dateInputValue(value) {
  if (!value) return ''
  return String(value).slice(0, 10)
}

function timeInputValue(value) {
  if (!value) return ''
  return String(value).slice(0, 5)
}

export default App
