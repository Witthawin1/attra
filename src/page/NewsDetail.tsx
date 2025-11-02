import React from "react";
import { Breadcrumb, Typography, Card , Button, Layout, Image } from "antd";
import { ArrowLeftOutlined } from '@ant-design/icons';
 import { useNavigate } from "react-router-dom"; 
import type { BreadcrumbProps } from "antd";
const { Title, Paragraph } = Typography;
const { Content } = Layout;


const newsItem = {
    title: "Case study : เมื่อแบรนด์เลือกทำเลถูก",
    date: "October 26, 2025",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui. Proin eget tortor risus. Curabitur aliquet quam id dui posuere blandit.",
    secondaryContent: "Nulla porttitor accumsan tincidunt. Donec rutrum congue leo eget malesuada. Sed porttitor lectus nibh. Quisque velit nisi, pretium ut lacinia in, elementum id enim.",
    author: "Jane Doe"
};

const NewsDetail: React.FC = () => {
    const navigate = useNavigate(); 

    const breadcrumbItems : BreadcrumbProps['items'] = [
        {
            title: <a href="/news" className="text-gray-600 hover:text-blue-500 transition-colors">News</a>,
            href: '/news',
        },
        {
            title: <span className="text-gray-900 font-medium">{newsItem.title}</span>,
        },
    ];
    const handleBack = () => {
         navigate(-1); 
    }

    return (
        <Layout className="min-h-screen bg-white!">
            <Content className="p-5">
                <div className="max-w-6xl mx-auto">
                    <Button 
                        type="text" 
                        className="p-0 flex items-center text-base text-gray-700 hover:text-blue-600 transition-colors" 
                        onClick={handleBack}
                    >
                        <ArrowLeftOutlined className="mr-1" /> Back
                    </Button>

                    <div className="py-4">
                        <Breadcrumb
                            separator=">"
                            items={breadcrumbItems}
                            className="text-sm md:text-base" 
                        />
                    </div> 
                    <div className="max-w-4xl mx-auto mt-4">
                        <Paragraph className="text-sm md:text-4xl font-bold mb-2 text-orange-700!">
                            {newsItem.author} • {newsItem.date}
                        </Paragraph>
                        <Title level={1} className="text-2xl! md:text-4xl! font-bold! mb-2">
                            {newsItem.title}
                        </Title>

                        <Card className="p-6 md:p-10 border-0!">
                            <Paragraph className="text-lg leading-relaxed mb-6">
                                {newsItem.content}
                            </Paragraph>
                            <Image width={400} src="" alt={newsItem.title}></Image>
                            <Paragraph className="text-lg leading-relaxed mb-6">
                                {newsItem.secondaryContent}
                            </Paragraph>
                        </Card>
                    </div>
                </div>
            </Content> 
        </Layout>
    );
};

export default NewsDetail;