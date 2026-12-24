import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles/fonts.css'
import './styles/site.css'

const root = document.getElementById('root')
const app = <App lang={document.documentElement.lang} />

// The build ships ready-made HTML; the dev server starts empty.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
