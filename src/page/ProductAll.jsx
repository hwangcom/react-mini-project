import React, { useEffect, useState } from 'react'
import ProductCard from '../component/ProductCard'
import { Container, Row, Col } from 'react-bootstrap'
import { useSearchParams } from 'react-router-dom'

const ProductAll = () => {
  const [productList, setProductList] = useState([])
  const [query, setQuery] = useSearchParams()

  const getProducts = async () => {
    let searchQuery = query.get('q') || ''
    let url = `https://my-json-server.typicode.com/hwangcom/react-mini-project/products?q=${searchQuery}`
    let res = await fetch(url)
    let data = await res.json()
    setProductList(data)
  }

  useEffect(() => {
    getProducts()
  }, [query])

  return (
    <div>
      <Container>
        <Row>
          {
            productList.map((menu) => (
              <Col lg={3} key={menu.id}>
                <ProductCard item={menu} />
              </Col>
            ))
          }
        </Row>
      </Container>

    </div>
  )
}

export default ProductAll
