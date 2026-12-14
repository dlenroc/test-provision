import { expectTypeOf, test } from 'vitest'
import type { Prepared } from '@dlenroc/test-provision'
import type { counter } from '../../helpers/contracts.js'

test('type-check modules run next to precollected tests', () => {
  expectTypeOf<Awaited<ReturnType<Prepared<typeof counter>['next']>>>().toEqualTypeOf<number>()
})
