import { Col, Row} from "antd"


const CopyRight = () => {
    const year = new Date().getFullYear()
  return (

        <div className="container max-w-full">
            <Row>
                <Col span={24}>
                    <p className="text-center bg-indigo-500 text-white py-4">
                        &copy; {year} My App. All rights reserved.
                    </p>
                </Col>
            </Row>
        </div>
    
  )
}

export default CopyRight