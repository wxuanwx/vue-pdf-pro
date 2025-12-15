import type { Plugin } from 'vue'
import {  VuePDF } from './components'

export const VuePDFPlugin: Plugin = {
  install(Vue) {
    Vue.component(VuePDF.name!, VuePDF)
  },
}

export * from './components'
export default VuePDFPlugin
