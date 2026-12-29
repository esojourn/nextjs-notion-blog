'use client'

import { useEffect, useState } from 'react'
import hermesRelease from './hermesRelease.json'

const { version, windowsBundle, windowsBytes } = hermesRelease
const url = `https://dl.alz-ai.cn/static/hermes/v${version}/${windowsBundle}`

// 镜像站独立发布，未同步或文件不完整时仍可使用官方直链。
export default function HermesMirror() {
  const [available, setAvailable] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    fetch(url, { method: 'HEAD', signal: controller.signal })
      .then((response) => {
        setAvailable(response.ok && Number(response.headers.get('content-length')) === windowsBytes)
      })
      .catch(() => {})
    return () => controller.abort()
  }, [])

  return available ? <a href={url}>本站镜像 · 通用版</a> : null
}
