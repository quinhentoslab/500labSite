export default function ExternalLink({ rel = 'noopener', ...props }) {
  return <a target="_blank" rel={rel} {...props} />
}
