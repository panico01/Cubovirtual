// node --experimental-strip-types scripts/check-solare.mjs
import assert from 'node:assert/strict'
import { properties, filterProperties, defaultFilters, financing, monthlyCost, visitDays, propertyOf } from '../app/portfolio/solare-imoveis/app/data.ts'

// filtros
const venda = filterProperties(properties, defaultFilters)
assert.ok(venda.length > 0 && venda.every((p) => p.deal === 'venda'))
const aluguel = filterProperties(properties, { ...defaultFilters, deal: 'aluguel', maxPrice: 7_000 })
assert.equal(venda.length + aluguel.length, properties.length) // todo imóvel aparece numa das duas abas, com o preço máximo padrão
assert.ok(filterProperties(properties, { ...defaultFilters, hood: 'Cambuí' }).every((p) => p.hood === 'Cambuí'))
assert.ok(filterProperties(properties, { ...defaultFilters, minBeds: 4 }).every((p) => p.beds >= 4))
assert.ok(filterProperties(properties, { ...defaultFilters, maxPrice: 1_000_000 }).every((p) => p.price <= 1_000_000))
assert.ok(filterProperties(properties, { ...defaultFilters, kind: 'cobertura' }).every((p) => p.kind === 'cobertura'))
const asc = filterProperties(properties, { ...defaultFilters, sort: 'menor' }).map((p) => p.price)
assert.deepEqual(asc, [...asc].sort((a, b) => a - b))
assert.deepEqual(filterProperties(properties, { ...defaultFilters, onlyFavs: true }, ['cobertura']).map((p) => p.id), ['cobertura'])
assert.equal(filterProperties(properties, { ...defaultFilters, onlyFavs: true }, []).length, 0)

// SAC: 500 mil com 20% de entrada em 30 anos → financia 400 mil; 1ª parcela > última; total > financiado
const f = financing(500_000, 20, 30)
assert.equal(f.financed, 400_000)
const i = Math.pow(1.115, 1 / 12) - 1
assert.ok(Math.abs(f.first - (400_000 / 360 + 400_000 * i)) < 0.01)
assert.ok(f.first > f.last && f.total > f.financed)
assert.ok(financing(500_000, 50, 30).first < f.first)
assert.equal(financing(500_000, 100, 30).first, 0)

// aluguel e visitas
assert.equal(monthlyCost(propertyOf('studio')), 1_900 + 380 + 80)
const days = visitDays(new Date(2026, 9, 10)) // sábado 10/10/2026
assert.equal(days.length, 6)
assert.ok(days.every((d) => d.getDay() !== 0))
assert.equal(days[0].getDate(), 12) // pula o domingo 11
console.log('ok — regras da imobiliária')
