# Toast

- Status: pending
- Chunk: 02
- Source files: artifacts/qul/src/components/ui/toast.tsx, artifacts/qul/src/components/ui/toaster.tsx
- Source exports: ToastProvider, ToastViewport, Toast, ToastTitle, ToastDescription, ToastClose, ToastAction, Toaster
- Source import path(s): @/components/ui/toast, @/components/ui/toaster
- Unique importing files: 3 — App.tsx, components/ui/toaster.tsx, hooks/use-toast.ts
- Internal component dependencies: Toast primitives are composed into the Toaster wrapper
- Shared source runtime: cn utility; QUL use-toast state hook
- External package imports: @radix-ui/react-toast, class-variance-authority, lucide-react
- Stories/tests: none found in the source app.

Toast includes the Radix toast primitives and the app's Toaster wrapper.

## Build contract

This is metadata collected before component porting. Before building this chunk, reopen the source implementation, its complete import graph and styles, representative consumer examples, and any available behavior tests or stories. Preserve the real source API, behavior, accessibility states, and dependencies; restyle with the design-system's generated DTCG variables. Record implementation-specific variants, states, exact source line ranges, fidelity checks, and final status here when this family is built.
