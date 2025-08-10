import aj from '@/lib/arcjet'
import { auth } from '@/lib/auth'
import { ArcjetDecision, slidingWindow, validateEmail } from '@arcjet/next'
import { toNextJsHandler } from 'better-auth/next-js'
import { NextRequest } from 'next/server'
import ip from '@arcjet/ip'
import { request } from 'http'

const emailValidation = aj.withRule(
  validateEmail({ mode: 'LIVE', block: ['DISPOSABLE', 'INVALID', 'NO_MX_RECORDS'] })
)

const rateLimit = aj.withRule(
  slidingWindow({
    mode: 'LIVE',
    interval: '2m',
    max: 2,
    characteristics: ['fingerprint'],
  })
)

const protectedAuth = async (request: NextRequest): Promise<ArcjetDecision> => {
  const session = await auth.api.getSession({ headers: request.headers })

  let userId: string

  if (session?.user?.id) {
    userId = session.user.id
  } else {
    userId = ip(request) || '127.0.0.1'
  }

  if (request.nextUrl.pathname.startsWith('/api/auth/sign-in')) {
    const body = await request.clone().json()

    if (typeof body.email === 'string') {
      return emailValidation.protect(request, { email: body.email })
    }
  }

  return rateLimit.protect(request, { fingerprint: userId })
}

const authHandlers = toNextJsHandler(auth.handler)

export const { GET } = authHandlers

export const POST = async (request: NextRequest) => {
  const decision = await protectedAuth(request)

  if (decision.isDenied()) {
    if (decision.reason.isEmail()) {
      throw new Error('Email validation failed')
    }

    if (decision.reason.isRateLimit()) {
      throw new Error('Rate limit exceeded')
    }

    if (decision.reason.isShield()) {
      throw new Error('Shield turned on, protected against malicious actions')
    }
  }

  return authHandlers.POST(request)
}
