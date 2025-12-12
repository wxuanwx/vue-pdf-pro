<template>
  <div class="container">
    <VuePDF :pdf="pdf" :pages="pages" />
  </div>
</template>

<script setup lang="ts">
import { usePDF, VuePDF } from '../package/pdf/index'
const { pdf, pages } = usePDF('https://storage.djyanbao.com/dj-docs/c3f44bc55999f3486f537a9556cd31b8f9d9e8d8.pdf?u=115&t=1765506419900&token=6ca81ab151ed364ced6ee7799639e479')
</script>

<style  lang="scss">
.container {
  width: 500px;
}

</style>
