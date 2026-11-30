
import {
  Sun,
  Moon,
  Cloud,
  CloudSun,
  CloudMoon,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudSnow,
  CloudLightning,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface WeatherIconProps {
  code: number
  isDay?: boolean
  size?: number
  className?: string
}

export function WeatherIcon({
  code,
  isDay = true,
  size = 32,
  className,
}: WeatherIconProps) {
  let Icon: LucideIcon

  if (code === 0) {
    Icon = isDay ? Sun : Moon
  } else if (code === 1) {
    Icon = isDay ? CloudSun : CloudMoon
  } else if ([2, 3].includes(code)) {
    Icon = Cloud
  } else if ([45, 48].includes(code)) {
    Icon = CloudFog
  } else if ([51, 53, 55, 56, 57].includes(code)) {
    Icon = CloudDrizzle
  } else if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    Icon = CloudRain
  } else if ([71, 73, 75, 77, 85, 86].includes(code)) {
    Icon = CloudSnow
  } else if ([95, 96, 99].includes(code)) {
    Icon = CloudLightning
  } else {
    Icon = Cloud
  }

  return (
    <Icon
      size={size}
      className={className}
      aria-hidden="true"
      strokeWidth={1.7}
    />
  )
}
