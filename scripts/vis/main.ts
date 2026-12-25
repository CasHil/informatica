// Mounts the explorer on a visualisation page. The page carries its settings as JSON in
// <script id="vis-data">; the component and its slide props come from the registry.
import { createApp } from 'vue'
import '../../slidev-brand/theme/styles/tokens.css'
import '../../slidev-brand/theme/styles/base.css'
import '../../addon/styles/merk.css'
import '../../addon/styles/les.css'
import '../../addon/styles/bouwstenen.css'
import './verkenner.css'
import Verkenner from './Verkenner.vue'
import register from 'virtual:vis-register'

const plek = document.getElementById('verkenner')
const data = JSON.parse(document.getElementById('vis-data')?.textContent ?? '{}')
const laad = register[data.id]
if (plek && laad) {
  laad().then((mod) => {
    createApp(Verkenner, { comp: mod.default, attrs: mod.attrs, klasse: mod.klasse, data }).mount(plek)
  }).catch((e: unknown) => {
    plek.innerHTML = '<p class="vk-fout">Deze visualisatie kon niet laden. Probeer de pagina opnieuw te openen.</p>'
    console.error(e)
  })
}
