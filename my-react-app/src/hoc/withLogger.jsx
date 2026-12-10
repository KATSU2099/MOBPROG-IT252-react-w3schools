import { useEffect } from 'react'

export const withLogger = (WrappedComponent, label) => {
  const name = label || WrappedComponent.displayName || WrappedComponent.name || 'Component'

  const WithLogger = (props) => {
    useEffect(() => {
      console.log(`[${name}] mounted`)
      return () => console.log(`[${name}] unmounted`)
    }, [])

    return <WrappedComponent {...props} />
  }

  WithLogger.displayName = `withLogger(${name})`
  return WithLogger
}

export default withLogger
