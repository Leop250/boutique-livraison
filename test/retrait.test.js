import { describe, it, expect } from 'vitest'
import { calculerFraisRetrait } from '../src/livraison.js'

describe('calculerFraisRetrait', () => {
  it('est gratuit', () => {
    expect(calculerFraisRetrait()).toBe(0)
  })
})
