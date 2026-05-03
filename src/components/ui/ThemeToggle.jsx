import useTheme from '../../hooks/useTheme'
import Button from './Button.jsx'

export const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme()

  return (
    <Button size="sm" onClick={toggleTheme}>
      {isDark ? '[DARK MODE ■]' : '[LIGHT MODE □]'}
    </Button>
  )
}

export default ThemeToggle
