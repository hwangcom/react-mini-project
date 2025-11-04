import React, { useEffect, useState } from 'react'
import { Col, Container, Row, Form } from 'react-bootstrap'
import { useParams } from 'react-router-dom'

const ProductDetail = () => {
  const [productDetail, setProductDetail] = useState(null)
  const { id } = useParams()
  const getProductDetail = async () => {
    let url = `https://my-json-server.typicode.com/hwangcom/react-mini-project/products/${id}`
    let res = await fetch(url)
    let data = await res.json()
    setProductDetail(data)
  }

  useEffect(() => {
    getProductDetail()
  }, [])
  return (
    <Container>
      <Row>
        <Col className='product-img'>
          <img src={productDetail?.img} />
        </Col>
        <Col className='product-info'>
          <div>{productDetail?.title}</div>
          <div>{productDetail?.price}</div>
          <div>{productDetail?.choice ? 'Conscious choice' : ''}</div>
          <Form.Select aria-label="Default select example">
            <option>Size select menu</option>
            <option value="S">{productDetail?.size[0]}</option>
            <option value="M">{productDetail?.size[1]}</option>
            <option value="L">{productDetail?.size[2]}</option>
          </Form.Select>
        </Col>
      </Row>
    </Container>
  )
}

export default ProductDetail
