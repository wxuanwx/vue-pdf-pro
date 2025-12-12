# vue-tiptap-mermaid

Vue3 Mobile Rich Text Editor

## Installation

```bash
    This plugin needs to be used together with @ tiptap/pm and @ tiptap/vue-3. Please install them first.
    npm i vue-tiptap-mermaid
    pnpm i vue-tiptap-mermaid
    yarn add vue-tiptap-mermaid
```

## Usage

```
// index.vue
<script setup lang="ts">
  import { Editor, EditorContent } from '@tiptap/vue-3'
  import MarkdownMermaid from 'vue-tiptap-mermaid'
  new Editor({
    extensions: [
      ...
      MarkdownMermaid
    ]
  })
</script>
```
