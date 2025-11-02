import React from 'react';
import { Card, Typography, Space, Button } from 'antd';
import { CalendarOutlined } from '@ant-design/icons';
import Paragraph from 'antd/es/typography/Paragraph';

const { Title, Text } = Typography;

interface Article {
  id: number;
  title: string;
  category: string;
  date: string;
  snippet: string;
  imageUrl: string;
}

interface ArticleCardProps {
  article: Article;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => (
  <Card 
    hoverable 
    className="mb-6 w-[45%] md:w-[30%] overflow-hidden rounded-lg transition duration-300 hover:shadow-xl border-none "
    bodyStyle={{ padding: 0 }}
  >
    <div className="flex flex-col">
      <div className="overflow-hidden rounded-xl p-2">
        <img 
          alt={article.title} 
          src={article.imageUrl} 
          className="w-full h-full object-cover rounded-xl" 
        />
      </div>
      
      <div className="p-3 flex flex-col justify-between">
        <div>
         <Paragraph className="text-xs! font-bold text-orange-700! mb-0.5!">
            {article.category} • {article.date}
          </Paragraph>
          <Text className="text-xs! text-gray-600 font-bold">{article.title}</Text>
          <Text className="text-xs! text-gray-600 leading-relaxed block">{article.snippet}</Text>
        </div>
        </div>
      </div>
  </Card>
);

export default ArticleCard;
