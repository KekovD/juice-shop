/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import path from 'node:path'
import { type Request, type Response, type NextFunction } from 'express'

export function serveLogFiles () {
  return ({ params }: Request, res: Response, next: NextFunction) => {
    const file = params.file

    if (!file.includes('/')) {
      const baseDir = path.resolve('logs/')
      const resolvedPath = path.resolve('logs/', file)

      if (!resolvedPath.startsWith(baseDir + path.sep) && resolvedPath !== baseDir) {
        return res.status(403).json({ error: 'Access denied' })
      }
      res.sendFile(resolvedPath)
    } else {
      res.status(403)
      next(new Error('File names cannot contain forward slashes!'))
    }
  }
}
