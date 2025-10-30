"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Canvas, useThree } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import { Color, Fog, Group, Scene, Vector3 } from "three"
import ThreeGlobe from "three-globe"

import { cn } from "@/lib/utils"
import type { FeatureCollection } from "geojson"
import countries from "@/data/globe.json"

type ArcDatum = {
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
  data: ArcDatum[]
  globeConfig?: GlobeConfig
  className?: string
}

type GlobePoints = {
  size: number
  order: number
  color: string
  lat: number
  lng: number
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

const RING_PROPAGATION_SPEED = 3

const EMPTY_FEATURES: FeatureCollection = countries as FeatureCollection

export function World({ data, globeConfig, className }: WorldProps) {
  const config = useMemo(() => ({ ...DEFAULT_CONFIG, ...globeConfig }), [globeConfig])
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const scene = useMemo(() => {
    const baseScene = new Scene()
    baseScene.fog = new Fog(config.fogColor, 400, 1800)
    return baseScene
  }, [config.fogColor])

  if (!mounted) {
    return <div className={cn("relative aspect-square w-full", className)} />
  }

  return (
    <div className={cn("relative aspect-square w-full", className)}>
      <Canvas
        scene={scene}
        camera={{
          position: [0, 0, config.cameraDistance],
          fov: 50,
          near: 180,
          far: 1800,
        }}
        dpr={[1, 1.8]}
      >
        <color attach="background" args={[config.backgroundColor]} />
        <WebGLRendererConfig />
        <ambientLight color={config.ambientLight} intensity={0.6} />
        <directionalLight
          color={config.directionalLeftLight}
          position={new Vector3(-360, 120, 240)}
          intensity={0.8}
        />
        <directionalLight
          color={config.directionalTopLight}
          position={new Vector3(-160, 420, 160)}
          intensity={0.6}
        />
        <pointLight
          color={config.pointLight}
          position={new Vector3(200, 160, 120)}
          intensity={0.9}
        />
        <GitHubGlobe data={data} config={config} />
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          autoRotate={config.autoRotate}
          autoRotateSpeed={config.autoRotateSpeed}
          minDistance={config.cameraDistance}
          maxDistance={config.cameraDistance}
          minPolarAngle={config.orbitMinPolar}
          maxPolarAngle={config.orbitMaxPolar}
        />
      </Canvas>
    </div>
  )
}

function GitHubGlobe({ data, config }: { data: ArcDatum[]; config: Required<GlobeConfig> }) {
  const groupRef = useRef<Group>(null)
  const globeRef = useRef<ThreeGlobe | null>(null)
  const [initialized, setInitialized] = useState(false)

  useEffect(() => {
    const group = groupRef.current
    if (!group || globeRef.current) return

    const globe = new ThreeGlobe()
    group.add(globe)
    globeRef.current = globe
    setInitialized(true)

    return () => {
      if (group && globeRef.current) {
        group.remove(globeRef.current)
      }
      globeRef.current = null
    }
  }, [])

  useEffect(() => {
    if (!initialized || !globeRef.current) return

    const material = globeRef.current.globeMaterial() as {
      color: Color
      emissive: Color
      emissiveIntensity: number
      shininess: number
    }

    material.color = new Color(config.globeColor)
    material.emissive = new Color(config.emissive)
    material.emissiveIntensity = config.emissiveIntensity
    material.shininess = config.shininess
  }, [initialized, config.globeColor, config.emissive, config.emissiveIntensity, config.shininess])

  useEffect(() => {
    if (!initialized || !globeRef.current) return

    const arcs = data ?? []
    const pointCandidates: GlobePoints[] = []

    arcs.forEach((arc) => {
      pointCandidates.push(
        {
          size: config.pointSize,
          order: arc.order,
          color: arc.color,
          lat: arc.startLat,
          lng: arc.startLng,
        },
        {
          size: config.pointSize,
          order: arc.order,
          color: arc.color,
          lat: arc.endLat,
          lng: arc.endLng,
        },
      )
    })

    const uniquePoints = dedupePoints(pointCandidates)

    globeRef.current
      .hexPolygonsData(EMPTY_FEATURES.features ?? [])
      .hexPolygonResolution(3)
      .hexPolygonMargin(0.7)
      .showAtmosphere(config.showAtmosphere)
      .atmosphereColor(config.atmosphereColor)
      .atmosphereAltitude(config.atmosphereAltitude)
      .hexPolygonColor(() => config.polygonColor)

    globeRef.current
      .arcsData(arcs)
      .arcStartLat((d) => (d as ArcDatum).startLat)
      .arcStartLng((d) => (d as ArcDatum).startLng)
      .arcEndLat((d) => (d as ArcDatum).endLat)
      .arcEndLng((d) => (d as ArcDatum).endLng)
      .arcColor((d) => (d as ArcDatum).color)
      .arcAltitude((d) => (d as ArcDatum).arcAlt)
      .arcStroke(() => [0.32, 0.28, 0.3][Math.floor(Math.random() * 3)])
      .arcDashLength(config.arcLength)
      .arcDashGap(15)
      .arcDashInitialGap((d) => (d as ArcDatum).order)
      .arcDashAnimateTime(config.arcTime)

    globeRef.current
      .pointsData(uniquePoints)
      .pointColor((point) => (point as GlobePoints).color)
      .pointAltitude(0.0)
      .pointRadius(2.4)
      .pointsMerge(true)

    globeRef.current
      .ringsData([])
      .ringColor(() => config.polygonColor)
      .ringMaxRadius(config.maxRings)
      .ringPropagationSpeed(RING_PROPAGATION_SPEED)
      .ringRepeatPeriod((config.arcTime * config.arcLength) / Math.max(1, config.rings))

    globeRef.current.pointOfView({ lat: 20, lng: -30, altitude: 2.4 }, 1400)
  }, [initialized, data, config])

  useEffect(() => {
    if (!initialized || !globeRef.current || !data?.length) return

    const interval = window.setInterval(() => {
      const randomArcs = pickRandomSubset(data, Math.ceil(Math.max(1, data.length * 0.6)))
      const rings = randomArcs.map((arc) => ({
        lat: arc.startLat,
        lng: arc.startLng,
        color: arc.color,
      }))
      globeRef.current?.ringsData(rings)
    }, 2200)

    return () => window.clearInterval(interval)
  }, [initialized, data])

  return <group ref={groupRef} />
}

function WebGLRendererConfig() {
  const { gl, size } = useThree()

  useEffect(() => {
    gl.setPixelRatio(Math.min(window.devicePixelRatio, 1.8))
    gl.setSize(size.width, size.height)
  }, [gl, size])

  return null
}

function dedupePoints(points: GlobePoints[]) {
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

export type { ArcDatum as GitHubArcDatum }
