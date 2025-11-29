export default {
  track(event_name, properties) {
    if (typeof fbq !== 'undefined') {
      properties = properties || {}
      fbq('track', event_name, properties)
    } else {
      console.warn('Pixel is not installed')
    }
  },
}
