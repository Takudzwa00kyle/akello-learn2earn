interface LoadingSpinnerProps {
  label?: string
  size?: 'small' | 'medium' | 'large'
}

function LoadingSpinner({ label = 'Loading', size = 'medium' }: LoadingSpinnerProps) {
  return (
    <span className={`ui-spinner ui-spinner-${size}`} role="status" aria-label={label}>
      <span className="ui-spinner-ring" aria-hidden="true" />
      <span className="visually-hidden">{label}</span>
    </span>
  )
}

export default LoadingSpinner