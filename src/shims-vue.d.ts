// Lets typescript-eslint resolve `.vue` imports from `.ts` files.
// (vue-tsc resolves real SFC types itself and takes precedence over this.)
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<object, object, unknown>
  export default component
}
