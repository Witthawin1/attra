import React, { CSSProperties } from 'react';
import { Carousel, Typography } from 'antd';

const { Title } = Typography;


const contentStyle: CSSProperties = {
  height: '8em',
  color: '#fff',
  lineHeight: '400px', 
  textAlign: 'center',
  background: '#364d79',
  fontSize: '48px', 
  fontWeight: 'bold',
};


const ImageCarousel: React.FC = () => (
  <div className="w-screen mx-auto shadow-2xl overflow-hidden">
    <Carousel 
      autoplay 
      effect="fade" 
      dotPosition="bottom"
    >
      <div>
        <div style={contentStyle}>
          <Title level={1} style={{ color: '#fff', margin: 0, lineHeight: '400px' }}>Slide 1</Title>
        </div>
      </div>
      <div>
        <div style={contentStyle}>
          <Title level={1} style={{ color: '#fff', margin: 0, lineHeight: '400px' }}>Slide 2</Title>
        </div>
      </div>
      <div>
        <div style={contentStyle}>
          <Title level={1} style={{ color: '#fff', margin: 0, lineHeight: '400px' }}>Slide 3</Title>
        </div>
      </div>
      <div>
        <div style={contentStyle}>
          <Title level={1} style={{ color: '#fff', margin: 0, lineHeight: '400px' }}>Slide 4</Title>
        </div>
      </div>
    </Carousel>
  </div>
);

export default ImageCarousel;