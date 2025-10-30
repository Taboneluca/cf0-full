"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import createGlobe from "globe.gl"
import type { FeatureCollection } from "geojson"

import { cn } from "@/lib/utils"
import countries from "@/data/globe.json"

// Keep these types local to avoid importing the react-three/fiber-based file at runtime
export type GitHubArcDatum = {
  order: number
  startLat: number
  startLng: number
  endLat: number
  endLng: number
  arcAlt: number
  color: string
}

export type GlobeConfig = {
  pointSize?: number
  globeColor?: string
  showAtmosphere?: boolean
  atmosphereColor?: string
  atmosphereAltitude?: number
  emissive?: string
  emissiveIntensity?: number
  shininess?: number
  polygonColor?: string
  ambientLight?: string
  directionalLeftLight?: string
  directionalTopLight?: string
  pointLight?: string
  arcTime?: number
  arcLength?: number
  rings?: number
  maxRings?: number
  autoRotate?: boolean
  autoRotateSpeed?: number
  backgroundColor?: string
  fogColor?: string
  cameraDistance?: number
  orbitMinPolar?: number
  orbitMaxPolar?: number
}

type WorldProps = {
  data: GitHubArcDatum[]
  globeConfig?: GlobeConfig
  className?: string
}

const DEFAULT_CONFIG: Required<GlobeConfig> = {
  pointSize: 1.2,
  globeColor: "#151515",
  showAtmosphere: true,
  atmosphereColor: "#ffffff",
  atmosphereAltitude: 0.12,
  emissive: "#000000",
  emissiveIntensity: 0.12,
  shininess: 0.9,
  polygonColor: "rgba(255,255,255,0.12)",
  ambientLight: "#ffffff",
  directionalLeftLight: "#8f9bb3",
  directionalTopLight: "#e1e5f2",
  pointLight: "#ffffff",
  arcTime: 2600,
  arcLength: 0.8,
  rings: 2,
  maxRings: 3,
  autoRotate: true,
  autoRotateSpeed: 0.8,
  backgroundColor: "transparent",
  fogColor: "#0f0f0f",
  cameraDistance: 320,
  orbitMinPolar: Math.PI / 3.6,
  orbitMaxPolar: Math.PI - Math.PI / 3,
}

const EMPTY_FEATURES: FeatureCollection = countries as FeatureCollection

export function World({ data, globeConfig, className }: WorldProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const globeRef = useRef<ReturnType<typeof createGlobe> | null>(null)
  const config = useMemo(() => ({ ...DEFAULT_CONFIG, ...globeConfig }), [globeConfig])

  function normalizeColor(color: string | undefined) {
    if (!color) return undefined
    if (color.trim().toLowerCase() === "transparent") return "rgba(0,0,0,0)"
    return color
  }
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  // Create globe instance once
  useEffect(() => {
    if (!mounted) return
    const container = containerRef.current
    if (!container || globeRef.current) return

    // Create instance and mount to container
    const globe = createGlobe()
    globe(container)
    globeRef.current = globe

    // Base appearance (ensure valid color string)
    globe
      .backgroundColor(normalizeColor(config.backgroundColor) as string)
      .globeImageUrl("https://unpkg.com/three-globe/example/img/earth-dark.jpg")
      .bumpImageUrl("https://unpkg.com/three-globe/example/img/earth-topology.png")
    globe.showAtmosphere(config.showAtmosphere)
    globe.atmosphereColor(config.atmosphereColor)
    globe.atmosphereAltitude(config.atmosphereAltitude)

    // Hex polygons (countries)
    globe
      .hexPolygonsData((EMPTY_FEATURES.features as any[]) ?? [])
      .hexPolygonResolution(3)
      .hexPolygonMargin(0.7)
      .hexPolygonColor(() => config.polygonColor)

    // Controls
    const controls = globe.controls() as any
    if (controls) {
      controls.enablePan = false
      controls.enableZoom = false
      controls.autoRotate = config.autoRotate
      controls.autoRotateSpeed = config.autoRotateSpeed
      // Constrain vertical orbit; globe.gl uses OrbitControls under the hood
      controls.minPolarAngle = config.orbitMinPolar
      controls.maxPolarAngle = config.orbitMaxPolar
    }

    // Initial POV
    globe.pointOfView({ lat: 20, lng: -30, altitude: 2.4 }, 1400)

    // Resize handling
    const resize = () => {
      if (!container || !globeRef.current) return
      const { width, height } = container.getBoundingClientRect()
      globeRef.current.width(width)
      globeRef.current.height(height)
      // cap DPR for performance like the r3f impl
      const dpr = Math.min(window.devicePixelRatio || 1, 1.8)
      const renderer = (globeRef.current as any).renderer()
      if (renderer && renderer.setPixelRatio) renderer.setPixelRatio(dpr)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(container)

    return () => {
      ro.disconnect()
      try {
        // Remove canvas
        const canvas = container.querySelector("canvas")
        if (canvas) canvas.remove()
      } finally {
        globeRef.current = null
      }
    }
  }, [mounted, config.backgroundColor, config.showAtmosphere, config.atmosphereColor, config.atmosphereAltitude, config.autoRotate, config.autoRotateSpeed, config.orbitMinPolar, config.orbitMaxPolar])

  // Update visual material properties when config changes
  useEffect(() => {
    const globe = globeRef.current
    if (!globe) return

    // Globe material (globe.gl exposes three-globe API)
    const material = (globe as any).globeMaterial?.()
    if (material) {
      try {
        if (material.color?.set) material.color.set(normalizeColor(config.globeColor) ?? "#151515")
      } catch {
        material.color?.set?.("#151515")
      }
      try {
        if (material.emissive?.set) material.emissive.set(normalizeColor(config.emissive) ?? "#000000")
      } catch {
        material.emissive?.set?.("#000000")
      }
      if (typeof config.emissiveIntensity === "number") material.emissiveIntensity = config.emissiveIntensity
      if (typeof config.shininess === "number") material.shininess = config.shininess
    }
  }, [config.globeColor, config.emissive, config.emissiveIntensity, config.shininess])

  // Set arcs, points, and rings based on data
  useEffect(() => {
    const globe = globeRef.current
    if (!globe) return

    const arcs = data ?? []

    // Build unique point set from arc endpoints
    const pointCandidates: Array<{ lat: number; lng: number; color: string; size: number; order: number }> = []
    arcs.forEach((arc) => {
      pointCandidates.push(
        { lat: arc.startLat, lng: arc.startLng, color: arc.color, size: config.pointSize, order: arc.order },
        { lat: arc.endLat, lng: arc.endLng, color: arc.color, size: config.pointSize, order: arc.order },
      )
    })
    const uniquePoints = dedupePoints(pointCandidates)

    globe
      .arcsData(arcs)
      .arcStartLat((d: any) => d.startLat)
      .arcStartLng((d: any) => d.startLng)
      .arcEndLat((d: any) => d.endLat)
      .arcEndLng((d: any) => d.endLng)
      .arcColor((d: any) => d.color)
      .arcAltitude((d: any) => d.arcAlt)
      .arcStroke(() => [0.32, 0.28, 0.3][Math.floor(Math.random() * 3)])
      .arcDashLength(config.arcLength)
      .arcDashGap(15)
      .arcDashInitialGap((d: any) => d.order)
      .arcDashAnimateTime(config.arcTime)

    globe
      .pointsData(uniquePoints)
      .pointColor((p: any) => p.color)
      .pointAltitude(0.0)
      .pointRadius(2.4)
      .pointsMerge(true)

    globe
      .ringsData([])
      .ringColor(() => config.polygonColor)
      .ringMaxRadius(config.maxRings)
      .ringPropagationSpeed(3)
      .ringRepeatPeriod((config.arcTime * config.arcLength) / Math.max(1, config.rings))
  }, [data, config])

  // Periodically animate rings from random arc sources
  useEffect(() => {
    if (!data?.length) return
    const globe = globeRef.current
    if (!globe) return

    const interval = window.setInterval(() => {
      const randomArcs = pickRandomSubset(data, Math.ceil(Math.max(1, data.length * 0.6)))
      const rings = randomArcs.map((arc) => ({ lat: arc.startLat, lng: arc.startLng, color: arc.color }))
      globe.ringsData(rings)
    }, 2200)

    return () => window.clearInterval(interval)
  }, [data])

  if (!mounted) {
    return <div className={cn("relative w-full", className)} />
  }

  return <div ref={containerRef} className={cn("relative w-full", className)} />
}

function dedupePoints(points: Array<{ lat: number; lng: number; color: string; size: number; order: number }>) {
  const seen = new Set<string>()
  return points.filter((point) => {
    const key = `${point.lat.toFixed(3)}-${point.lng.toFixed(3)}`
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

function pickRandomSubset<T>(items: T[], count: number) {
  if (count >= items.length) return items
  const indices = new Set<number>()
  while (indices.size < count) {
    indices.add(Math.floor(Math.random() * items.length))
  }
  return Array.from(indices).map((index) => items[index])
}


