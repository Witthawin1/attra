import React, { useState } from 'react';
import { Layout, Menu, Typography, Pagination, Button, Drawer } from 'antd';
import { MenuOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';


import ArticleCard from '../component/article/ArticleCard.tsx'; 
import ImageCarousel from '../component/Courasel.tsx';

const { Header, Content, Footer } = Layout;
const { Title } = Typography;


interface Article {
  id: number;
  title: string;
  category: string;
  date: string;
  snippet: string;
  imageUrl: string;
}


const mockArticles: Article[] = [
  { id: 1, title: 'ทำไม React Router DOM ถึงสำคัญสำหรับ SPA', category: 'เทคนิค', date: '25 ต.ค. 2568', snippet: 'เรียนรู้หลักการทำงานของการเปลี่ยนหน้าโดยไม่โหลดใหม่ทั้งหมด เพื่อประสบการณ์ผู้ใช้ที่รวดเร็ว...', imageUrl: 'https://picsum.photos/400/250?random=1' },
  { id: 2, title: 'Ant Design: คู่มือฉบับเริ่มต้นใช้งาน Layout', category: 'UI/UX', date: '12 ต.ค. 2568', snippet: 'การวางโครงสร้างหน้าเว็บด้วย AntD Layout เพื่อให้เป็นระเบียบและง่ายต่อการบำรุงรักษา...', imageUrl: 'https://picsum.photos/400/250?random=2' },
  { id: 3, title: 'Tailwind CSS กับ AntD: การทำงานร่วมกันที่ไม่คาดคิด', category: 'เทคนิค', date: '01 ต.ค. 2568', snippet: 'เราสามารถใช้ Utility-first CSS ร่วมกับ Component Library ได้อย่างไรเพื่อประสิทธิภาพสูงสุด...', imageUrl: 'https://picsum.photos/400/250?random=3' },
];


const ArticlePageUI: React.FC = () => {
    const [drawerVisible, setDrawerVisible] = useState<boolean>(false);
    

    const menuItems: MenuProps['items'] = [
      { key: 'home', label: <a href="/">หน้าหลัก</a> },
      { key: 'articles', label: <a href="/article">บทความ</a> },
      { key: 'contact', label: <a href="/contact">ติดต่อ</a> },
    ];


    const HeaderContent = (
        <Header className="bg-white sticky top-0 z-50 shadow-md h-16 flex items-center justify-center px-4 md:px-6">
          <div className="max-w-7xl w-full flex justify-between items-center">

            <div className="text-xl font-extrabold text-blue-600 tracking-wide">
              ADS-BNB BLOG
            </div>
            
            <Menu
              selectedKeys={['articles']}
              mode="horizontal"
              items={menuItems}
              className="hidden lg:flex"
              style={{ flex: 1, justifyContent: 'flex-end', borderBottom: 'none' }}
            />

            <Button 
                type="text" 
                icon={<MenuOutlined />} 
                className="lg:hidden" 
                onClick={() => setDrawerVisible(true)}
            />
          </div>
        </Header>
    );

    const AppFooter = (
      <Footer className="text-center text-white p-8">
        © 2025 ADS-BNB Blog. All Rights Reserved.
      </Footer>
    );

    return (
        <Layout className="min-h-screen bg-white!">
            {HeaderContent}
            <ImageCarousel /> 
            <Content className="py-10 px-8">
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
                    
                    <div className="lg:col-span-2">


                        <Title level={2} className="mb-6 text-2xl font-extrabold">
                            <span className='text-2xl font-semibold'>Lastest News</span>
                        </Title>

                        <div>
                            
                        </div>
                        
                          <Title level={2} className="mb-6 text-2xl font-extrabold">
                            <span className='text-2xl font-semibold'>All News</span>
                        </Title>

                        <div className='flex flex-row flex-wrap gap-4'>
                        {mockArticles.map((article: Article) => (
                            <ArticleCard key={article.id} article={article} />
                        ))}
                        </div>
                        
                        <div className="flex justify-center mt-8">
                            <Pagination defaultCurrent={1} total={50} showSizeChanger={false} />
                        </div>
                    </div>

                </div>
            </Content>

            {AppFooter}

            <Drawer
                title="เมนูนำทาง"
                placement="right"
                onClose={() => setDrawerVisible(false)}
                open={drawerVisible} 
            >
                <Menu items={menuItems} mode="vertical" selectedKeys={['articles']} className='border-none' />
            </Drawer>

        </Layout>
    );
};

export default ArticlePageUI;
