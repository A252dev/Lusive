export default async function MinecraftIcon(props: { className: string }) {
  return (
    <svg
      className={`text-white ${props.className} w-16 h-16`}
      width="800px"
      height="800px"
      viewBox="0 0 48 48"
      id="b"
      xmlns="http://www.w3.org/2000/svg"
    >
      <polygon
        fill="none"
        stroke="currentColor"
        stroke-linecap="round"
        stroke-linejoin="round"
        points="40.9004 14.2733 40.8452 33.7266 24.0274 43.5 24.0826 24.0467 40.9004 14.2733"
      ></polygon>
      <polygon
        fill="none"
        stroke="currentColor"
        stroke-linecap="round"
        stroke-linejoin="round"
        points="24.0826 24.0467 24.0274 43.5 7.0996 33.7267 7.1548 14.2734 24.0826 24.0467"
      ></polygon>
      <polygon
        fill="none"
        stroke="currentColor"
        stroke-linecap="round"
        stroke-linejoin="round"
        points="40.9004 14.2733 24.0826 24.0467 7.1548 14.2734 23.9726 4.5 40.9004 14.2733"
      ></polygon>
    </svg>
  )
}
