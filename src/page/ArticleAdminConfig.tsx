import React, { useState } from 'react';
import { Table, Tag, Switch, Typography, Space, Tooltip, Dropdown, Menu } from 'antd';
import { EditOutlined, DeleteOutlined, PushpinOutlined, MoreOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

const { Paragraph } = Typography;

interface ArticleDataType {
  key: string;
  id: number;
  articleTitle: string;
  description: string;
  publishedDate: string;
  bannerCover: string;
  status: boolean;
  imageUrl: string;
}

const mockData: ArticleDataType[] = [
  {
    key: '16', id: 16,
    articleTitle: 'Case Study: เมื่อแบรนด์เลือกทำเลถูก ยอดขายเพิ่มแบบไม่ต้องยิงแอดแพง',
    description: 'เคล็ดลับที่สุดแห่ง "ทำเลทอง" คือกุญแจสำคัญของการโปรโมทธุรกิจให้ปังโดยไม่ต้องพึ่งออนไลน์เพิ่ม...',
    publishedDate: '30/10/2025', bannerCover: 'Not in banner', status: true,
    imageUrl: 'uploaded:image_5d6af2.jpg-d8a3add0-e69f-4524-81a6-0e0252b59092', // ใช้ placeholder
  },
  {
    key: '15', id: 15,
    articleTitle: 'Feature ใหม่ของ ads-bnb! กรอกโค้ด adsbnb2025 รับส่วนลดทันที 5%',
    description: 'adsbnb เปิดตัว Feature ใหม่ "Coupon/Code" กรอกโค้ด adsbnb2025 รับส่วนลดค่าเช่าทันที 5% สำหรับค่าป้ายโฆษณา...',
    publishedDate: '27/10/2025', bannerCover: 'Not in banner', status: true,
    imageUrl: 'uploaded:image_5d6af2.jpg-d8a3add0-e69f-4524-81a6-0e0252b59092', 
  },
  {
    key: '14', id: 14,
    articleTitle: 'Welcome New Partner: Meprompt Selective',
    description: 'บทความนี้มีเมนูอาหารอินเดียมากมายให้เลือกสรร ไม่ว่าจะเป็น แกงกะหรี่, ชาอินเดีย, แป้งนาน เป็นต้น...',
    publishedDate: '27/10/2025', bannerCover: 'Not in banner', status: true,
    imageUrl: 'uploaded:image_5d6af2.jpg-d8a3add0-e69f-4524-81a6-0e0252b59092', 
  },
  {
    key: '13', id: 13,
    articleTitle: 'พาซามูหล่าล่ากิน ShooLoongKan เลี้ยวหลงขาน สาขา ICONSIAM',
    description: 'พาซามูหล่าล่ากิน ShooLoongKan เลี้ยวหลงขาน ICONSIAM มีเมนูอร่อยแบบเสฉวนรสเข้มข้นน่าเจ้าที่พลาด...',
    publishedDate: '07/10/2025', bannerCover: 'Not in banner', status: true,
    imageUrl: 'uploaded:image_5d6af2.jpg-d8a3add0-e69f-4524-81a6-0e0252b59092', 
  },
];

const getColumns = (
  handleStatusChange: (key: string, checked: boolean) => void, 
  handleAction: (key: string, action: string) => void
): ColumnsType<ArticleDataType> => [
  {
    title: 'ID',
    dataIndex: 'id',
    key: 'id',
    width: 60,
  },
  {
    title: 'Article Cover',
    dataIndex: 'imageUrl',
    key: 'imageUrl',
    width: 100,
    render: (imageUrl: string) => (
      <div className="w-16 h-10 overflow-hidden rounded-sm">
        <img 
          src="https://picsum.photos/seed/article-id/100/60" // Placeholder image URL
          alt="Cover" 
          className="object-cover w-full h-full" 
        />
      </div>
    ),
  },
  {
    title: 'Article Title',
    dataIndex: 'articleTitle',
    key: 'articleTitle',
    width: 250,
    render: (text: string) => (
      <Tooltip title={text}>
        <Paragraph className="!mb-0" ellipsis={{ rows: 2 }}>
          {text}
        </Paragraph>
      </Tooltip>
    ),
  },
  {
    title: 'Description',
    dataIndex: 'description',
    key: 'description',
    render: (text: string) => (
      <Paragraph className="!mb-0 text-gray-500" ellipsis={{ rows: 2 }}>
        {text}
      </Paragraph>
    ),
  },
  {
    title: 'Published Date',
    dataIndex: 'publishedDate',
    key: 'publishedDate',
    width: 120,
    sorter: (a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime(),
  },
  {
    title: 'Banner Cover',
    dataIndex: 'bannerCover',
    key: 'bannerCover',
    width: 120,
    render: (text: string) => (
      <Tag color={text.toLowerCase().includes('banner') ? 'green' : 'default'}>
        {text}
      </Tag>
    ),
  },
  {
    title: 'Status', 
    dataIndex: 'status',
    key: 'status',
    width: 90,
    render: (status: boolean, record) => (
      <Switch 
        checked={status} 
        onChange={(checked) => handleStatusChange(record.key, checked)}
        checkedChildren="ON"
        unCheckedChildren="OFF"
      />
    ),
  },
  {
    title: 'Actions',
    key: 'actions',
    width: 120,
    render: (_, record) => (
      <Space size="middle">
        <Tooltip title="แก้ไข">
          <EditOutlined 
            className="text-blue-500 cursor-pointer hover:text-blue-700 transition" 
            onClick={() => handleAction(record.key, 'edit')}
          />
        </Tooltip>
        
        <Tooltip title="ลบ">
          <DeleteOutlined 
            className="text-red-500 cursor-pointer hover:text-red-700 transition" 
            onClick={() => handleAction(record.key, 'delete')}
          />
        </Tooltip>
        
        <Dropdown 
          overlay={
            <Menu onClick={({ key }) => handleAction(record.key, key)}>
              <Menu.Item key="pin" icon={<PushpinOutlined />}>
                Pin to Top
              </Menu.Item>
              <Menu.Item key="view">
                View Details
              </Menu.Item>
            </Menu>
          }
          trigger={['click']}
        >
          <MoreOutlined className="text-gray-500 cursor-pointer hover:text-gray-700 transition" />
        </Dropdown>
      </Space>
    ),
  },
];


const ArticleAdminConfig = () => {
  const [data, setData] = useState<ArticleDataType[]>(mockData);
  
  const handleStatusChange = (key: string, checked: boolean) => {
    setData(prevData =>
      prevData.map(item =>
        item.key === key ? { ...item, status: checked } : item
      )
    );
    console.log(`Article ${key} status changed to: ${checked}`);
  };

  const handleAction = (key: string, action: string) => {
    console.log(`Action '${action}' performed on Article ID: ${key}`);
    if (action === 'delete') {
      setData(prevData => prevData.filter(item => item.key !== key));
    }
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold mb-6">Article Management</h1>
      <Table
        columns={getColumns(handleStatusChange, handleAction)}
        dataSource={data}
        rowKey="key" 
        pagination={{ pageSize: 10, showSizeChanger: true, showTotal: (total) => `Total ${total} items` }}
        scroll={{ x: 1200 }} 
        bordered
      />
    </div>
  );
};

export default ArticleAdminConfig;