# Toast

- Status: implemented
- Chunk: 02
- Source files: artifacts/qul/src/components/ui/toast.tsx, artifacts/qul/src/components/ui/toaster.tsx
- Source lines: `artifacts/qul/src/components/ui/toast.tsx:1–126`; `artifacts/qul/src/components/ui/toaster.tsx:1–33`
- Source exports: ToastProvider, ToastViewport, Toast, ToastTitle, ToastDescription, ToastClose, ToastAction, Toaster
- Source import path(s): @/components/ui/toast, @/components/ui/toaster
- Unique importing files: 3 — App.tsx, components/ui/toaster.tsx, hooks/use-toast.ts
- Internal component dependencies: Toast primitives are composed into the Toaster wrapper
- Shared source runtime: cn utility; QUL use-toast state hook
- External package imports: @radix-ui/react-toast, class-variance-authority, lucide-react
- Stories/tests: none found in the source app.

Toast includes the Radix toast primitives and the app's Toaster wrapper.


## Implemented component

- Source lines: `artifacts/qul/src/components/ui/toast.tsx:1–126`; `artifacts/qul/src/components/ui/toaster.tsx:1–33`
- Package modules: `src/components/ui/toast.tsx`, `src/components/ui/toaster.tsx`, `src/hooks/use-toast.tsx`
- API and behavior: source exports, props, native/Radix semantics, and interaction states are preserved; app aliases resolve to package-local shared helpers.
- Theme: semantic component styling resolves against the generated light/dark token theme; global interaction utilities are exported with the stylesheet.
- Package story: `src/preview/demos/chunk-02-04.tsx` contains this family’s labeled specimen in chunk 02.
- Source tests/stories: none were found in the QUL app. This package supplies the family’s visual example.
