'use client'

import {useState} from 'react'
import type {Product} from '@/lib/types'
import {ProductCard} from './ProductCard'

export function ProductFilter({products}: {products: Product[]}) {
  const [filter, setFilter] = useState('All')
  const groups = ['All', ...Array.from(new Set(products.map(item => item.group).filter(Boolean) as string[]))]
  return <>
    <div className="filter-bar" role="group" aria-label="Filter roofing products">{groups.map(group => <button key={group} className={filter === group ? 'active' : ''} type="button" onClick={() => setFilter(group)} aria-pressed={filter === group}>{group === 'All' ? 'All products' : group}</button>)}</div>
    <div className="product-grid" aria-live="polite">{products.filter(item => filter === 'All' || item.group === filter).map((product, index) => <ProductCard key={product._id} product={product} index={index} />)}</div>
  </>
}
