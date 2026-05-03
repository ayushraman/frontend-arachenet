import Spinner from './Spinner'
import useUISounds from '../../hooks/useUISounds.js'

export const Button = ({ variant = 'default', size = 'md', loading = false, sound = 'click', children, onMouseEnter, onClick, style, ...rest }) => {
  const { playHover, playClick, playGenerate } = useUISounds()

  const sizeStyles = {
    xs: { padding: '2px 8px', fontSize: '0.6rem' },
    sm: { padding: '4px 12px', fontSize: '0.65rem' },
    md: { padding: '8px 16px', fontSize: '0.75rem' },
    lg: { padding: '12px 24px', fontSize: '1rem' },
  }

  const variantClass =
    variant === 'primary'
      ? 'nb-btn--primary'
      : variant === 'danger'
        ? 'nb-btn--danger'
        : ''

  const handleMouseEnter = (event) => {
    if (sound !== 'none') playHover()
    onMouseEnter?.(event)
  }

  const handleClick = (event) => {
    if (!loading) {
      if (sound === 'generate') {
        playGenerate()
      } else if (sound !== 'none') {
        playClick()
      }
    }
    onClick?.(event)
  }

  return (
    <button
      className={`nb-btn ${variantClass}`}
      disabled={loading}
      onMouseEnter={handleMouseEnter}
      onClick={handleClick}
      style={{
        ...sizeStyles[size],
        ...style,
      }}
      {...rest}
    >
      {loading ? <Spinner /> : children}
    </button>
  )
}

export default Button
