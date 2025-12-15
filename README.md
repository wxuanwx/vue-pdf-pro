# vue-pdf-pro

插件说明，使用前需要提前安装pdfjs-dist

[English](https://github.com/wxuanwx/vue-pdf-pro/blob/master/README_en.md)

## 安装
    npm i vue-pdf-pro pdfjs-dist
    pnpm i vue-pdf-pro pdfjs-dist
    yarn add vue-pdf-pro pdfjs-dist

## 使用

```
// index.vue
 <VuePDF v-for="page in pages" :key="`key${page}`" :pdf="pdf" :page="page" />
<script setup lang="ts">
    import { VuePDF, usePDF } from 'vue-pdf-pro'
    import 'vue-pdf-pro/lib/index.css'
    const { pdf, pages } = usePDF('https://xxx.pdf')
</script>
```
