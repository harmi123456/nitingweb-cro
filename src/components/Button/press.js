export function press(button) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  button.animate(
    [
      { easing: 'ease-out' },
      {
        offset: 0.3,
        transform: 'scale(0.88)',
        easing: 'cubic-bezier(0.3, 0, 0.2, 1)',
      },
      { transform: 'scale(1)' },
    ],
    300,
  )
}
